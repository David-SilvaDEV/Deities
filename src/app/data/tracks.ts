export interface Track {
  name: string;
  artist: string;
  /** Identificador de la portada en el CDN de Spotify, sin el prefijo de tamaño. */
  cover: string;
  kind: 'track' | 'album';
  id: string;
  /** Video de YouTube (lo que va después de "v="). Con él suena completa sin cuenta; sin él se usa Spotify. */
  youtube?: string;
}

export const TRACKS: readonly Track[] = [
  { name: 'Me Sobran Ganas', artist: 'Dael Santos & Deivy Wills', cover: '4bb5295733654c8b824a5711', kind: 'track', id: '0M2lyhKq2ty2sJyx5vjuIa' },
  { name: 'LOCO', artist: 'Dael Santos', cover: '1f69ccfddc1b7f9600921022', kind: 'track', id: '0OoDKXuR7BcEEq4d1ZafpZ' },
  { name: 'Mi Musa', artist: 'Dael Santos', cover: '014d6757eb53e773e52c78e9', kind: 'track', id: '4P4aO6Rqkt9cdd3PQdYtoC' },
  { name: 'Como Atari', artist: 'Dael Santos & Cristian MDM', cover: '10eccdaedf354b4d9bf8b9fb', kind: 'track', id: '0qxa8R5h4DOWFir5n5geCB' },
  { name: 'Deseos', artist: 'Dael Santos & Leidy Garcia', cover: '12780912dd4c57b965fe1880', kind: 'track', id: '3GgpkE4kbbVTocd7HSGpVd' },
  { name: 'Universe', artist: 'Dael Santos', cover: '34dcce6260d314cf80e121f6', kind: 'track', id: '3Iv2pehJHyprlsFHPYVbSM' },
  { name: 'Luci', artist: 'Dael Santos', cover: '7f97fd5f0aee2d3671325fde', kind: 'track', id: '4YxXKrwrJqxni0Epm5guMd' },
  { name: 'Pensándote', artist: 'Dael Santos & Golden Mind', cover: '45ca1c45f665dbb890cf797b', kind: 'track', id: '2w0qH2MThWOeOasVRmOe8n' },
  { name: 'KILY', artist: 'Joyd', cover: '860e56a04ab0337aaea3389d', kind: 'track', id: '64WzlUF2phTH6T7msz87Dm' },
  { name: 'Tu ser amado (Unplugged)', artist: 'Draco Fusión', cover: '0eafd7073351168aa938885c', kind: 'track', id: '1GkPEj029uD460zptbAPZL' },
  { name: 'Soy solo un chico (Unplugged)', artist: 'Draco Fusión', cover: '45af918c899ed5bc54f683a9', kind: 'track', id: '4o8ha55JAt6WKsJ6OUd6Mk' },
  { name: 'E-S-T-E-R-E-O-T-I-P-O-S (Unplugged)', artist: 'Draco Fusión', cover: 'a37114f22c94c5faeddf5b3a', kind: 'track', id: '4gHYPoxZHZCnquKe1tEmuS' },
  { name: 'Contestame (Version Original)', artist: 'Joyd', cover: '4c85f82e43341fdbd59f1d0f', kind: 'album', id: '7eyYVjNCoMwc1tWlnPf6FQ' },
  { name: 'Bad Navidad (Original)', artist: 'Joyd & nattu', cover: 'e45b61d7bb40b07bc440565b', kind: 'album', id: '6XZzEwAz78xx4R7nDn0hLa' },
  { name: 'Contra La Pared (Original)', artist: 'Joyd & L Hache', cover: 'b331584e3708f9bf47ba95e1', kind: 'album', id: '6cqzmnONuLvulOKIsc9b2c' },
];

const CDN = 'https://i.scdn.co/image/ab67616d';
export const coverSmall = (t: Track) => `${CDN}00001e02${t.cover}`;
export const coverLarge = (t: Track) => `${CDN}0000b273${t.cover}`;
export const spotifyUrl = (t: Track) => `https://open.spotify.com/${t.kind}/${t.id}`;
export const spotifyUri = (t: Track) => `spotify:${t.kind}:${t.id}`;
