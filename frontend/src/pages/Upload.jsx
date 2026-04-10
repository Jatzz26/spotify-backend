import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Upload() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'artist') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a file');
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('artist', user.id); 
    formData.append('music', file);

    try {
      const res = await axios.post('/api/music/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage(res.data.message || 'Successfully uploaded!');
      setTitle('');
      setFile(null);
      // reset file input
      e.target.reset();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'artist') return null;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', marginTop: '40px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '32px', color: 'white' }}>Upload New Track</h1>
      
      {message && <div style={{ 
        padding: '16px', marginBottom: '24px', borderRadius: '4px',
        background: message.includes('success') ? 'rgba(29, 185, 84, 0.1)' : 'rgba(226,33,52,0.1)',
        color: message.includes('success') ? 'var(--spotify-green)' : '#e22134',
      }}>
        {message}
      </div>}

      <div style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: '8px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Track Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter track title"
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px solid #727272',
                background: 'var(--bg-darker)', color: 'white', fontSize: '16px'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 700 }}>Audio File (MP3/WAV)</label>
            <input 
              type="file" 
              accept="audio/*"
              onChange={(e) => setFile(e.target.files[0])}
              required
              style={{
                width: '100%', padding: '14px', borderRadius: '4px', border: '1px dashed #727272',
                background: 'rgba(255,255,255,0.02)', color: 'white', fontSize: '16px', cursor: 'pointer'
              }}
            />
          </div>

          <button type="submit" disabled={loading} style={{
            background: 'var(--spotify-green)', color: 'black', padding: '16px',
            borderRadius: '32px', fontSize: '16px', fontWeight: 700, marginTop: '8px',
            opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? 'Uploading...' : 'Upload Track'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Upload;
