import { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { PlayerContext } from '../context/PlayerContext';
import { Play, Search as SearchIcon, Music, Clock } from 'lucide-react';

// A random-but-consistent gradient per song, based on its id
const gradients = [
  'linear-gradient(135deg, #1db954, #191414)',
  'linear-gradient(135deg, #e22134, #560d14)',
  'linear-gradient(135deg, #2e77d0, #0d2345)',
  'linear-gradient(135deg, #8b5cf6, #2d1b6b)',
  'linear-gradient(135deg, #f59e0b, #6b2d00)',
  'linear-gradient(135deg, #06b6d4, #0c3040)',
  'linear-gradient(135deg, #ec4899, #570126)',
];
// Prefer the stored DB color, fall back to hash-based for old tracks
const getColor = (item) =>
  item.color || gradients[item._id.charCodeAt(item._id.length - 1) % gradients.length];

function formatDuration(secs) {
  if (!secs || isNaN(secs)) return '--:--';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [activeRow, setActiveRow] = useState(null);
  const { playTrack, currentTrack, isPlaying } = useContext(PlayerContext);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query.trim()) { setResults([]); return; }
      setLoading(true);
      try {
        const res = await axios.get(`/api/music/search?q=${encodeURIComponent(query)}`);
        setResults(res.data.musics || []);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    const timer = setTimeout(fetchSearchResults, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const isEmpty = !query.trim();
  const noResults = !loading && query.trim() && results.length === 0;

  return (
    <div style={{ minHeight: '100%', paddingBottom: '40px' }}>

      {/* ── Search bar ── */}
      <div style={{ marginBottom: '32px' }}>
        <div
          style={{
            position: 'relative',
            maxWidth: '480px',
            transition: 'max-width 0.3s ease',
          }}
        >
          <SearchIcon
            size={20}
            style={{
              position: 'absolute',
              left: '18px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: focused ? 'var(--text-primary)' : 'var(--text-secondary)',
              transition: 'color 0.2s',
              pointerEvents: 'none',
            }}
          />
          <input
            ref={inputRef}
            type="text"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              width: '100%',
              padding: '14px 20px 14px 50px',
              borderRadius: '32px',
              border: `2px solid ${focused ? 'var(--text-primary)' : 'transparent'}`,
              backgroundColor: 'var(--bg-card-hover)',
              color: 'var(--text-primary)',
              fontSize: '15px',
              fontWeight: 500,
              outline: 'none',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              boxShadow: focused ? '0 0 0 3px rgba(255,255,255,0.08)' : 'none',
            }}
          />
          {query && (
            <button
              onClick={() => { setQuery(''); inputRef.current?.focus(); }}
              style={{
                position: 'absolute', right: '16px', top: '50%',
                transform: 'translateY(-50%)',
                background: 'none', color: 'var(--text-secondary)',
                fontSize: '18px', lineHeight: 1, padding: '4px',
                borderRadius: '50%', transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ── Empty state: Browse categories ── */}
      {isEmpty && (
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px' }}>Browse all</h2>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px',
          }}>
            {[
              { label: 'Pop', gradient: 'linear-gradient(135deg, #e22134, #7c0011)' },
              { label: 'Hip-Hop', gradient: 'linear-gradient(135deg, #f59e0b, #6b2d00)' },
              { label: 'Electronic', gradient: 'linear-gradient(135deg, #2e77d0, #0d2345)' },
              { label: 'Rock', gradient: 'linear-gradient(135deg, #8b5cf6, #2d1b6b)' },
              { label: 'R&B', gradient: 'linear-gradient(135deg, #ec4899, #570126)' },
              { label: 'Jazz', gradient: 'linear-gradient(135deg, #1db954, #191414)' },
              { label: 'Classical', gradient: 'linear-gradient(135deg, #06b6d4, #0c3040)' },
              { label: 'Latin', gradient: 'linear-gradient(135deg, #f97316, #4a1000)' },
            ].map(({ label, gradient }) => (
              <div
                key={label}
                onClick={() => { setQuery(label); inputRef.current?.focus(); }}
                style={{
                  borderRadius: '8px',
                  height: '100px',
                  background: gradient,
                  display: 'flex', alignItems: 'flex-end',
                  padding: '12px', cursor: 'pointer',
                  fontWeight: 700, fontSize: '16px',
                  overflow: 'hidden', position: 'relative',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.5)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)'; }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Loading skeleton ── */}
      {loading && (
        <div>
          <div style={{ width: '160px', height: '22px', borderRadius: '4px', background: '#282828', marginBottom: '20px', animation: 'pulse 1.4s ease infinite' }} />
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              padding: '8px 16px', borderRadius: '6px', marginBottom: '4px',
            }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '2px', background: '#282828' }} />
              <div style={{ width: '56px', height: '56px', borderRadius: '4px', background: '#282828', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ width: '55%', height: '14px', borderRadius: '4px', background: '#282828', marginBottom: '8px' }} />
                <div style={{ width: '35%', height: '12px', borderRadius: '4px', background: '#1e1e1e' }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── No results ── */}
      {noResults && (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <Music size={64} color="var(--text-secondary)" style={{ marginBottom: '24px', opacity: 0.4 }} />
          <h3 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
            No results for "{query}"
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Try different keywords or check your spelling.
          </p>
        </div>
      )}

      {/* ── Results table ── */}
      {!loading && results.length > 0 && (
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px' }}>
            Top results
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 400, marginLeft: '12px' }}>
              {results.length} track{results.length !== 1 ? 's' : ''}
            </span>
          </h2>

          {/* Table header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 56px 1fr 1fr 80px',
            gap: '12px',
            padding: '0 16px 8px',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            marginBottom: '8px',
            color: 'var(--text-secondary)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}>
            <span style={{ textAlign: 'center' }}>#</span>
            <span />
            <span>Title</span>
            <span>Artist</span>
            <span style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} /> Duration
            </span>
          </div>

          {/* Rows */}
          {results.map((music, idx) => {
            const isCurrentTrack = currentTrack?._id === music._id;
            const gradient = getColor(music);

            return (
              <div
                key={music._id}
                onMouseEnter={() => setActiveRow(music._id)}
                onMouseLeave={() => setActiveRow(null)}
                onDoubleClick={() => playTrack(music)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '40px 56px 1fr 1fr 80px',
                  gap: '12px',
                  alignItems: 'center',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  background: isCurrentTrack
                    ? 'rgba(29,185,84,0.08)'
                    : activeRow === music._id ? 'rgba(255,255,255,0.06)' : 'transparent',
                  transition: 'background 0.15s ease',
                }}
              >
                {/* Index / Play button */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '24px' }}>
                  {activeRow === music._id ? (
                    <button
                      onClick={() => playTrack(music)}
                      style={{ background: 'none', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}
                    >
                      <Play size={16} fill="currentColor" />
                    </button>
                  ) : (
                    <span style={{
                      color: isCurrentTrack ? 'var(--spotify-green)' : 'var(--text-secondary)',
                      fontSize: '14px', fontWeight: isCurrentTrack ? 700 : 400,
                    }}>
                      {isCurrentTrack && isPlaying ? (
                        <span style={{ color: 'var(--spotify-green)', fontSize: '18px' }}>♫</span>
                      ) : idx + 1}
                    </span>
                  )}
                </div>

                {/* Album art placeholder */}
                <div style={{
                  width: '56px', height: '56px', borderRadius: '4px',
                  background: gradient, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: isCurrentTrack ? '0 0 12px rgba(29,185,84,0.3)' : 'none',
                  transition: 'box-shadow 0.2s',
                }}>
                  <Music size={20} color="rgba(255,255,255,0.5)" />
                </div>

                {/* Title */}
                <div style={{
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  <div style={{
                    fontWeight: 600, fontSize: '15px',
                    color: isCurrentTrack ? 'var(--spotify-green)' : 'var(--text-primary)',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    marginBottom: '4px',
                  }}>
                    {music.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Song</div>
                </div>

                {/* Artist */}
                <div style={{
                  fontSize: '14px', color: 'var(--text-secondary)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {music.artist?.username || 'Unknown Artist'}
                </div>

                {/* Duration */}
                <div style={{
                  textAlign: 'right', fontSize: '14px',
                  color: 'var(--text-secondary)',
                }}>
                  {formatDuration(music.duration)}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── CSS keyframe for skeleton ── */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

export default Search;
