import { songs, playlists } from '../../lib/data';

export async function GET({ url }) {
  const songId = url.searchParams.get('songId');

  if (!songId) {
    return new Response(JSON.stringify({ error: 'songId parameter is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const song = songs.find(s => s.id === Number(songId));

  if (!song) {
    return new Response(JSON.stringify({ error: 'Song not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const playlist = playlists.find(p => p.albumId === song.albumId);
  console.log("API - Fetched Playlist:", playlist);
  const songsInPlaylist = songs.filter(s => s.albumId === song.albumId);

  return new Response(JSON.stringify({
    song,
    playlist,
    songs: songsInPlaylist
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}