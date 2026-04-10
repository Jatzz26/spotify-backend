import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { PlayerContext } from '../context/PlayerContext';
import { AuthContext } from '../context/AuthContext';
import { Play, Pause, Music, Disc3 } from 'lucide-react';

const gradients = [
  'linear-gradient(135deg, #1db954 0%, #191414 100%)',
  'linear-gradient(135deg, #e22134 0%, #560d14 100%)',
  'linear-gradient(135deg, #2e77d0 0%, #0d2345 100%)',
  'linear-gradient(135deg, #8b5cf6 0%, #2d1b6b 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #6b2d00 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #0c3040 100%)',
  'linear-gradient(135deg, #ec4899 0%, #570126 100%)',
  'linear-gradient(135deg, #f97316 0%, #4a1000 100%)',
];
// Use stored color from DB, fall back to hash-based for old tracks
const getColor = (item) =>
  item.color || gradients[item._id.charCodeAt(item._id.length - 1) % gradients.length];

function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--bg-card)', padding: '16px',
      borderRadius: '8px', animation: 'skeletonPulse 1.4s ease infinite'
    }}>
      <div style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', background: '#282828', marginBottom: '16px' }} />
      <div style={{ height: '14px', borderRadius: '4px', background: '#282828', marginBottom: '8px', width: '70%' }} />
      <div style={{ height: '12px', borderRadius: '4px', background: '#1e1e1e', width: '45%' }} />
    </div>
  );
}

function MusicCard({ music, onPlay, isCurrentTrack, isPlaying }) {
  const [hovered, setHovered] = useState(false);
  const gradient = getColor(music);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(music)}
      style={{
        background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        padding: '16px',
        borderRadius: '8px',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background 0.25s ease, transform 0.2s ease, box-shadow 0.2s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      {/* Art */}
      <div style={{
        width: '100%', aspectRatio: '1',
        borderRadius: '4px', marginBottom: '16px',
        background: gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
        boxShadow: isCurrentTrack ? `0 0 20px rgba(29,185,84,0.4)` : '0 8px 24px rgba(0,0,0,0.5)',
        transition: 'box-shadow 0.3s',
      }}>
        <Music size={40} color="rgba(255,255,255,0.25)" />

        {/* Play button overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered || isCurrentTrack ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'var(--spotify-green)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            transform: hovered ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(8px)',
            transition: 'transform 0.25s ease',
          }}>
            {isCurrentTrack && isPlaying
              ? <Pause size={20} fill="black" color="black" />
              : <Play size={20} fill="black" color="black" style={{ marginLeft: '3px' }} />
            }
          </div>
        </div>
      </div>

      {/* Info */}
      <div style={{
        fontWeight: 700, fontSize: '15px', marginBottom: '4px',
        color: isCurrentTrack ? 'var(--spotify-green)' : 'var(--text-primary)',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        transition: 'color 0.2s',
      }}>
        {music.title}
      </div>
      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {music.artist?.username || 'Unknown Artist'}
      </div>
    </div>
  );
}

function AlbumCard({ album }) {
  const [hovered, setHovered] = useState(false);
  const gradient = getColor(album);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        padding: '16px', borderRadius: '8px', cursor: 'pointer',
        transition: 'background 0.25s ease, transform 0.2s ease, box-shadow 0.2s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      <div style={{
        width: '100%', aspectRatio: '1', borderRadius: '8px',
        marginBottom: '16px', background: gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      }}>
        <Disc3 size={40} color="rgba(255,255,255,0.3)" />
      </div>
      <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {album.title}
      </div>
      <div style={{ fontSize: '13px', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {album.artist?.username || 'Unknown Artist'} · {album.musics?.length || 0} tracks
      </div>
    </div>
  );
}

function SectionHeader({ title, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>{title}</h2>
      {count > 0 && (
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer' }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
        >
          Show all
        </span>
      )}
    </div>
  );
}

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const { playTrack, currentTrack, isPlaying } = useContext(PlayerContext);
  const { user } = useContext(AuthContext);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [musicRes, albumRes] = await Promise.all([
          axios.get('/api/music/musics'),
          axios.get('/api/music/albums'),
        ]);
        setMusics(musicRes.data.musics || []);
        setAlbums(albumRes.data.albums || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const cardGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
    gap: '20px',
    marginBottom: '48px',
  };

  return (
    <div style={{ paddingBottom: '40px' }}>

      {/* ── Hero header ── */}
      <div style={{
        marginBottom: '36px',
        padding: '32px 0 24px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <h1 style={{
          fontSize: '36px', fontWeight: 800,
          letterSpacing: '-1px', lineHeight: 1.1,
          marginBottom: '4px',
        }}>
          {greeting()}{user?.username ? `, ${user.username}` : ''}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          Here's what's trending right now
        </p>
      </div>

      {/* ── Featured quick-plays (first 4) ── */}
      {!loading && musics.length > 0 && (
        <div style={{ marginBottom: '48px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '8px',
          }}>
            {musics.slice(0, 6).map(music => {
              const isCurrent = currentTrack?._id === music._id;
              return (
                <div
                  key={music._id}
                  onClick={() => playTrack(music)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    background: isCurrent ? 'rgba(29,185,84,0.15)' : 'rgba(255,255,255,0.05)',
                    borderRadius: '6px', overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease',
                    border: isCurrent ? '1px solid rgba(29,185,84,0.3)' : '1px solid transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (!isCurrent) e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isCurrent) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                >
                  {/* Colored strip */}
                  <div style={{
                    width: '72px', height: '72px', flexShrink: 0,
                    background: getColor(music),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {isCurrent && isPlaying
                      ? <Pause size={20} fill="white" color="white" />
                      : <Play size={20} fill="white" color="white" style={{ marginLeft: '3px' }} />
                    }
                  </div>
                  <span style={{
                    fontWeight: 700, fontSize: '14px',
                    color: isCurrent ? 'var(--spotify-green)' : 'var(--text-primary)',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    paddingRight: '12px',
                  }}>
                    {music.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Top Tracks cards ── */}
      <SectionHeader title="Top Tracks" count={musics.length} />
      <div style={cardGrid}>
        {loading
          ? [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
          : musics.map(music => (
            <MusicCard
              key={music._id}
              music={music}
              onPlay={playTrack}
              isCurrentTrack={currentTrack?._id === music._id}
              isPlaying={isPlaying}
            />
          ))
        }
        {!loading && musics.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
            <Music size={56} style={{ opacity: 0.3, marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', fontWeight: 600 }}>No tracks yet</p>
            <p style={{ fontSize: '14px', marginTop: '4px' }}>Be the first artist to upload music!</p>
          </div>
        )}
      </div>

      {/* ── Albums section ── */}
      {(loading || albums.length > 0) && (
        <>
          <SectionHeader title="Albums" count={albums.length} />
          <div style={cardGrid}>
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
              : albums.map(album => <AlbumCard key={album._id} album={album} />)
            }
          </div>
        </>
      )}

      <style>{`
        @keyframes skeletonPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
      `}</style>
    </div>
  );
}
