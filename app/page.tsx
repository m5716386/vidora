'use client';

import { useMemo, useState } from 'react';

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

export default function Home() {
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const platform = useMemo(() => detectPlatform(url.trim()), [url]);

  function analyze() {
    if (!url.trim()) { setMessage('Paste a video link first.'); return; }
    if (!platform) { setMessage('This link is not recognized. Try a YouTube, Facebook, TikTok or X URL.'); return; }
    setMessage(`${platform} link recognized. Vidora currently supports guidance for content you own or are authorized to download; direct extraction is not enabled yet.`);
  }

  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="#top"><span className="brand-icon">V</span> vidora</a><div className="nav-links"><a href="#how">How it works</a><a href="#tools">Tools</a><a href="#about">About</a><button className="lang">EN / AR</button></div></nav>
      <section className="hero wrap" id="top">
        <div className="eyebrow"><span className="pulse"/> SIMPLE MEDIA TOOLS</div>
        <h1>Your media.<br/><span>Your way.</span></h1>
        <p className="lead">A simpler way to prepare and manage video and audio you own or have permission to use.</p>
        <div className="platforms" aria-label="Supported platforms">{platforms.map(p => <div className="platform" key={p.name}><span className={`platform-mark ${p.className}`}>{p.mark}</span>{p.name}</div>)}</div>
        <div className="link-card">
          <label htmlFor="video-url">Paste a video link</label>
          <div className="input-row"><input id="video-url" value={url} onChange={e => {setUrl(e.target.value);setMessage('');}} onKeyDown={e => e.key === 'Enter' && analyze()} placeholder="https://..." inputMode="url"/><button onClick={analyze}>Analyze link <span>→</span></button></div>
          {message && <p className="message" role="status">{message}</p>}
          <p className="fine">Only process media you own or are authorized to use. Platform terms and copyright rules apply.</p>
        </div>
        <div className="trust-row"><span>✦ No account required for basic tools</span><span>✦ Built for mobile</span><span>✦ Clear and simple</span></div>
      </section>
      <section className="tools-section" id="tools"><div className="wrap"><div className="section-head"><div><div className="eyebrow">EXPLORE VIDORA</div><h2>Tools for your media</h2></div><p>Useful utilities for files you have the right to edit and use.</p></div><div className="tool-grid"><article className="tool-card"><div className="tool-icon purple">⇄</div><h3>Video converter</h3><p>Prepare your own video files in common formats.</p><span className="soon">Coming soon</span></article><article className="tool-card"><div className="tool-icon coral">♫</div><h3>Audio tools</h3><p>Extract or convert audio from files you are allowed to use.</p><span className="soon">Coming soon</span></article><article className="tool-card"><div className="tool-icon blue">▣</div><h3>Video compressor</h3><p>Reduce file size while keeping practical quality.</p><span className="soon">Coming soon</span></article></div></div></section>
      <section className="how wrap" id="how"><div className="eyebrow">HOW IT WORKS</div><h2>Media tools, without the fuss.</h2><div className="steps"><div><b>01</b><h3>Choose a tool</h3><p>Pick the utility that fits the file you want to work with.</p></div><div><b>02</b><h3>Add your media</h3><p>Use your own file or content you have permission to process.</p></div><div><b>03</b><h3>Get your result</h3><p>Choose an available format and save your finished file.</p></div></div></section>
      <footer id="about"><div className="wrap footer-inner"><a className="brand" href="#top"><span className="brand-icon">V</span> vidora</a><p>Helpful tools for your everyday media.</p><div className="footer-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/contact">Contact</a><a href="/copyright">Copyright</a></div><small>© {new Date().getFullYear()} Vidora. All rights reserved.</small></div></footer>
    </main>
  );
}
