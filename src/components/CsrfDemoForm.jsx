import React, { useEffect, useState } from 'react';
import { getCsrfToken, postDemoForm } from '../lib/api';

export default function CsrfDemoForm() {
  const [csrf, setCsrf] = useState('');
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCsrfToken()
      .then(res => setCsrf(res.data.csrfToken))
      .catch(() => setError('Could not load CSRF token'));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!csrf) {
      setError('Missing CSRF token');
      return;
    }
    try {
      const res = await postDemoForm({ value }, csrf);
      setResult(res.data);
    } catch (e) {
      setError('Form submission failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{background:'#181e36', padding:16, borderRadius:8, color:'#fff', margin:'1rem 0'}}>
      <div><b>CSRF Demo Form</b></div>
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Type something…" style={{margin:'8px 0', padding:6, borderRadius:5}} />
      <button type="submit" style={{marginLeft:8, borderRadius:5, background:'#5c6bc0', color:'#fff', border:'none', padding:'6px 12px'}}>Send</button>
      {error && <div style={{color:'red', marginTop:8}}>Error: {error}</div>}
      {result && <div style={{marginTop:8}}>Result: <pre style={{display:'inline', color:'#b2ff59'}}>{JSON.stringify(result)}</pre></div>}
    </form>
  );
}
