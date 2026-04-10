import { useContext } from 'react';
import { PlayerContext } from '../context/PlayerContext';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

function PlayerBar() {
  const { 
    currentTrack, 
    isPlaying, 
    progress, 
    duration, 
    volume,
    togglePlay, 
    seek, 
    changeVolume 
  } = useContext(PlayerContext);

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeek = (e) => seek(Number(e.target.value));
  const handleVolume = (e) => changeVolume(Number(e.target.value));

  return (
    <div className="player-bar">
      <div className="track-info" style={{ width: '30%', display: 'flex', alignItems: 'center', gap: '16px' }}>
        {currentTrack ? (
          <>
            <div style={{ width: '56px', height: '56px', background: 'linear-gradient(135deg, var(--spotify-green), #60a5fa)', borderRadius: '4px' }}></div>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{currentTrack.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{currentTrack.artist?.username || 'Unknown Artist'}</div>
            </div>
          </>
        ) : (
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No track selected</div>
        )}
      </div>

      <div className="player-controls" style={{ width: '40%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '8px' }}>
          <button style={{ background: 'none', color: 'var(--text-secondary)' }}><SkipBack fill="currentColor" /></button>
          <button 
            onClick={togglePlay} 
            style={{ 
              width: '32px', height: '32px', borderRadius: '50%', background: 'var(--text-primary)', 
              color: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: 'scale(1)', transition: 'transform 0.1s ease'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {isPlaying ? <Pause fill="currentColor" size={20} /> : <Play fill="currentColor" size={20} style={{ marginLeft: '4px' }} />}
          </button>
          <button style={{ background: 'none', color: 'var(--text-secondary)' }}><SkipForward fill="currentColor" /></button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <span>{formatTime(progress)}</span>
          <input 
            type="range" 
            min="0" 
            max={duration || 100} 
            value={progress || 0} 
            onChange={handleSeek}
            style={{ flex: 1, accentColor: 'var(--spotify-green)', height: '4px', cursor: 'pointer' }}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="volume-controls" style={{ width: '30%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
        <Volume2 size={20} color="var(--text-secondary)" />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={handleVolume}
          style={{ width: '100px', accentColor: 'var(--spotify-green)', height: '4px', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}

export default PlayerBar;
