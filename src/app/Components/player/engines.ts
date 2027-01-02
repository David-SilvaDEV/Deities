import { Track, spotifyUri } from '../../data/tracks';

export interface PlaybackState {
  playing: boolean;
  /** Segundos. */
  position: number;
  duration: number;
}

export interface EngineEvents {
  state(state: PlaybackState): void;
  ended(): void;
  failed(): void;
}

export interface Engine {
  load(track: Track): void;
  play(): void;
  pause(): void;
  seek(seconds: number): void;
  destroy(): void;
}

/** Cada API se descarga una sola vez, y solo cuando alguien elige una canción. */
const apis = new Map<string, Promise<any>>();

function loadApi(src: string, callback: string, pick: (arg: any) => any): Promise<any> {
  let api = apis.get(src);
  if (!api) {
    api = new Promise((resolve, reject) => {
      (window as any)[callback] = (arg: any) => resolve(pick(arg));
      const script = document.createElement('script');
      script.src = src;
      script.onerror = () => {
        apis.delete(src);
        script.remove();
        reject(new Error(`No se pudo cargar ${src}`));
      };
      document.head.append(script);
    });
    apis.set(src, api);
  }
  return api;
}

export const youtubeApi = () =>
  loadApi('https://www.youtube.com/iframe_api', 'onYouTubeIframeAPIReady', () => (window as any).YT);

/** Spotify: canción completa con sesión iniciada en el navegador; sin ella, un fragmento. */
export function spotifyEngine(host: HTMLElement, first: Track, events: EngineEvents): Engine {
  let track = first;
  let controller: any;
  let destroyed = false;
  let last = 0;
  let started = false;
  let previous = '';
  let silence: ReturnType<typeof setTimeout> | undefined;

  loadApi('https://open.spotify.com/embed/iframe-api/v1', 'onSpotifyIframeApiReady', (api) => api)
    .then((api) => {
      if (destroyed) return;
      const requested = track;
      const options = { uri: spotifyUri(track), width: '100%', height: 80, theme: 'dark' };
      api.createController(host, options, (created: any) => {
        controller = created;
        if (destroyed) return controller.destroy();
        controller.addListener('ready', () => controller.play());
        controller.addListener('playback_update', ({ data }: any) => update(data));
        if (track !== requested) controller.loadUri(spotifyUri(track));
      });
    })
    .catch(() => !destroyed && events.failed());

  // Spotify no avisa cuando termina una canción: la posición llega a la duración (a veces sin
  // pasar a pausa), vuelve a cero, o simplemente dejan de llegar avisos.
  function update(data: { playingURI?: string; isPaused: boolean; position: number; duration: number }) {
    const { playingURI, isPaused, position, duration } = data;
    // Avisos atrasados de la canción anterior.
    if (destroyed || (playingURI && playingURI === previous)) return;
    clearTimeout(silence);
    events.state({ playing: !isPaused, position: position / 1000, duration: duration / 1000 });
    if (!isPaused && position > 0 && position < duration - 2000) started = true;
    const nearEnd = position >= duration - 2000;
    const finished =
      position >= duration - (isPaused ? 500 : 20) || (position === 0 && last >= duration - 2000);
    last = position;
    if (!started || duration <= 0) return;
    if (finished) finish();
    else if (nearEnd && !isPaused) silence = setTimeout(finish, duration - position + 1500);
  }

  function finish() {
    if (destroyed || !started) return;
    started = false;
    events.ended();
  }

  return {
    load(next) {
      clearTimeout(silence);
      previous = next === track ? '' : spotifyUri(track);
      track = next;
      last = 0;
      started = false;
      controller?.loadUri(spotifyUri(next));
      controller?.play();
    },
    play: () => controller?.togglePlay(),
    pause: () => controller?.pause(),
    seek: (seconds) => controller?.seek(seconds),
    destroy() {
      destroyed = true;
      clearTimeout(silence);
      controller?.destroy();
    },
  };
}

/** YouTube: canción completa para cualquier visitante, sin cuenta. */
export function youtubeEngine(host: HTMLElement, first: Track, events: EngineEvents): Engine {
  let track = first;
  let player: any;
  let ready = false;
  let destroyed = false;
  let timer: ReturnType<typeof setInterval> | undefined;

  const report = (playing: boolean) =>
    events.state({ playing, position: player.getCurrentTime(), duration: player.getDuration() });

  youtubeApi()
    .then((YT) => {
      if (destroyed) return;
      const requested = track;
      player = new YT.Player(host, {
        width: '100%',
        height: '100%',
        videoId: track.youtube,
        playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            ready = true;
            if (track !== requested) player.loadVideoById(track.youtube);
          },
          onStateChange: ({ data }: any) => {
            clearInterval(timer);
            if (destroyed) return;
            if (data === YT.PlayerState.ENDED) return events.ended();
            const playing = data === YT.PlayerState.PLAYING;
            report(playing);
            if (playing) timer = setInterval(() => report(true), 500);
          },
          onError: () => !destroyed && events.failed(),
        },
      });
    })
    .catch(() => !destroyed && events.failed());

  return {
    load(next) {
      track = next;
      if (ready) player.loadVideoById(next.youtube);
    },
    play: () => ready && player.playVideo(),
    pause: () => ready && player.pauseVideo(),
    seek: (seconds) => ready && player.seekTo(seconds, true),
    destroy() {
      destroyed = true;
      clearInterval(timer);
      player?.destroy();
    },
  };
}
