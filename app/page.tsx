'use client';

import { useEffect, useMemo, useState } from 'react';

const platforms = [
  { name: 'YouTube', mark: '▶', className: 'youtube' },
  { name: 'Facebook', mark: 'f', className: 'facebook' },
  { name: 'TikTok', mark: '♪', className: 'tiktok' },
  { name: 'X', mark: '𝕏', className: 'x' },
];

function detectPlatform(value: string) {
  try {
    const host = new URL(value).hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be') return 'YouTube';
    if (host === 'facebook.com' || host.endsWith('.facebook.com') || host === 'fb.watch') return 'Facebook';
    if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) return 'TikTok';
    if (host === 'x.com' || host.endsWith('.x.com') || host === 'twitter.com' || host.endsWith('.twitter.com')) return 'X';
    return null;
  } catch { return null; }
}

function formatSize(bytes: number) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState('');
  const platform = useMemo(() => detectPlatform(url.trim()), [url]);
  const directMediaUrl = useMemo(() => { try { const parsed = new URL(url.trim()); return ['http:', 'https:'].includes(parsed.protocol) && /\\.(mp4|webm|mov|m4v|mp3|wav|ogg|m4a|aac|flac)$/i.test(parsed.pathname) ? parsed.href : ''; } catch { return ''; } }, [url]);

  useEffect(() => {
    if (!file) { setFileUrl(''); return; }
    const objectUrl = URL.createObjectURL(file);
    setFileUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  function analyze() {
    if (!url.trim()) { setMessage('Paste a video link first.'); return; }
    if (directMediaUrl) { setMessage('Direct media file detected. Use the download button below.'); return; }
    if (platform) { setMessage(`${platform} link recognized. This platform does not provide an authorized direct-download link here. Use its official download/export option.`); return; }
    setMessage('This link is not a direct video or audio file. Paste a direct .mp4, .webm, .mov, .mp3 or other media-file URL.');
  }

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="#top"><span className="brand-icon">V</span> vidora</a><div className="nav-links"><a href="#how">How it works</a><a href="#tools">Tools</a><a href="#about">About</a><span className="lang">EN</span></div></nav>
      <section className="hero wrap" id="top">
        <div className="eyebrow"><span className="pulse"/> SIMPLE MEDIA TOOLS</div>
        <h1>Your media.<br/><span>Your way.</span></h1>
        <p className="lead">A simpler way to prepare and manage video and audio you own or have permission to use.</p>
        <div className="platforms" aria-label="Supported platforms">{platforms.map(p => <div className="platform" key={p.name}><span className={`platform-mark ${p.className}`}>{p.mark}</span>{p.name}</div>)}</div>
        <div className="link-card">
          <label htmlFor="video-url">Check a video link</label>
          <div className="input-row"><input id="video-url" value={url} onChange={e => {setUrl(e.target.value);setMessage('');}} onKeyDown={e => e.key === 'Enter' && analyze()} placeholder="https://..." inputMode="url"/><button onClick={analyze}>Check link <span>→</span></button></div>
          {message && <p className="message" role="status">{message}</p>}
          {directMediaUrl && <a className="save-file direct-download" href={directMediaUrl} download>Download video / audio <span>↓</span></a>}
          <p className="fine">Link checking does not download media. Respect platform terms, copyright and privacy.</p>
        </div>
        <div className="file-tool">
          <div className="file-tool-head"><div><div className="eyebrow">YOUR DEVICE</div><h2>Save a media file</h2><p>Select a video or audio file from your phone to preview it and save a copy.</p></div><span className="file-symbol">⇧</span></div>
          <label className="file-picker" htmlFor="media-file"><span className="upload-icon">＋</span><strong>Choose video or audio</strong><small>MP4, MOV, WEBM, MP3, WAV and other supported formats</small></label>
          <input className="hidden-file" id="media-file" type="file" accept="video/*,audio/*" onChange={e => setFile(e.target.files?.[0] ?? null)}/>
          {file && <div className="selected-file">
            <div className="selected-file-info"><strong>{file.name}</strong><span>{formatSize(file.size)} · {file.type || 'Media file'}</span></div>
            {fileUrl && (file.type.startsWith('video/') ? <video className="media-preview" src={fileUrl} controls playsInline /> : file.type.startsWith('audio/') ? <audio className="audio-preview" src={fileUrl} controls /> : <p className="fine">Preview is unavailable for this file type.</p>)}
            <div className="file-actions"><a className="save-file" href={fileUrl} download={file.name}>Save a copy <span>↓</span></a><button className="remove-file" onClick={() => setFile(null)}>Remove</button></div>
          </div>}
          <p className="fine">Your selected file stays in your browser; it is not uploaded to Vidora. This saves the original file without changing its quality.</p>
        </div>
        <div className="trust-row"><span>✦ No account required</span><span>✦ Files stay on your device</span><span>✦ Built for mobile</span></div>
      </section>
      <section className="tools-section" id="tools"><div className="wrap"><div className="section-head"><div><div className="eyebrow">EXPLORE VIDORA</div><h2>Tools for your media</h2></div><p>Useful utilities for files you have the right to edit and use.</p></div><div className="tool-grid"><article className="tool-card"><div className="tool-icon purple">⇄</div><h3>Video converter</h3><p>Convert your own video files between common formats.</p><span className="soon">In development</span></article><article className="tool-card"><div className="tool-icon coral">♫</div><h3>Audio tools</h3><p>Prepare and convert audio files you are allowed to use.</p><span className="soon">In development</span></article><article className="tool-card"><div className="tool-icon blue">▣</div><h3>Video compressor</h3><p>Reduce file size while keeping practical quality.</p><span className="soon">In development</span></article></div></div></section>
      <section className="how wrap" id="how"><div className="eyebrow">HOW IT WORKS</div><h2>Media tools, without the fuss.</h2><div className="steps"><div><b>01</b><h3>Choose your media</h3><p>Select a file stored on your device.</p></div><div><b>02</b><h3>Preview it</h3><p>Check the selected video or audio before saving.</p></div><div><b>03</b><h3>Save your copy</h3><p>Download the original file directly to your device.</p></div></div></section>
      <footer id="about"><div className="wrap footer-inner"><a className="brand" href="#top"><span className="brand-icon">V</span> vidora</a><p>Helpful tools for your everyday media.</p><div className="footer-links"><a href="mailto:hello@vidora.site">Contact</a><a href="#how">How it works</a></div><small>© {new Date().getFullYear()} Vidora. All rights reserved.</small></div></footer>
    </main>
  );
}
