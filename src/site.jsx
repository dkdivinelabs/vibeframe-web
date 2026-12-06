import React, { useRef, useState } from 'react';

const play = 'https://play.google.com/store/apps/details?id=com.dkdivinelabs.vibeframe';
const email = 'mailto:dkdivinelabs@gmail.com';
const scenes = [
  { key: 'home', label: 'Home', title: 'Pick a place to start.', copy: 'Browse featured designs, or jump straight into a format for your next post.' },
  { key: 'explore', label: 'Explore', title: 'Find a layout for the moment.', copy: 'Explore seasonal collections and filter templates by occasion or style.' },
  { key: 'scrapbook', label: 'Scrapbook', title: 'Give the trip its own page.', copy: 'Layer snapshots, frames and captions in a travel scrapbook.' },
  { key: 'editor', label: 'Editor', title: 'Put your spin on it.', copy: 'Replace photos, move layers and edit the text until it feels like yours.' },
  { key: 'export', label: 'Export', title: 'Keep it or share it.', copy: 'Preview the finished design and save a JPEG or PNG to your gallery.' },
];
const features = [
  { key: 'scrapbook', title: 'Scrapbooks', copy: 'Layer travel photos, birthday snapshots and everyday memories.' },
  { key: 'explore', title: 'Photo stories', copy: 'Find portrait layouts for the moments you want to share.' },
  { key: 'editor', title: 'Letter strips', copy: 'Make one design out of a sequence of photos and a few words.' },
];

function Icon({ size = 36 }) {
  return <img className="brand-icon" src="assets/icon.png" width={size} height={size} alt="" />;
}

function Header({ page }) {
  return <header><div className="wrap header-inner">
    <a className="wordmark" href="index.html"><Icon />VibeFrame</a>
    <nav aria-label="Main navigation">
      <a href="index.html#layouts">Layouts</a>
      <a href="vibeframe.html#tour" aria-current={page === 'vibeframe.html' ? 'page' : undefined}>App tour</a>
      <a href="support.html" aria-current={page === 'support.html' ? 'page' : undefined}>Support</a>
    </nav>
    <a className="button header-action" href={play}>Google Play ↗</a>
  </div></header>;
}

function Footer() {
  return <footer><div className="wrap">
    <div className="footer-grid">
      <div><a className="wordmark" href="index.html"><Icon size={40} />VibeFrame</a><p>Photo collages, scrapbooks and stories for Android.</p></div>
      <nav aria-label="Product links"><h2>Explore</h2><a href="index.html#layouts">Layouts</a><a href="vibeframe.html#tour">App tour</a><a href={play}>Google Play ↗</a></nav>
      <nav aria-label="Support and legal links"><h2>Support</h2><a href="support.html">Help center</a><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></nav>
      <div><h2>Get in touch</h2><a href={email}>dkdivinelabs@gmail.com</a><br /><a href="contact.html">Contact details</a></div>
    </div>
    <div className="footer-bottom"><small>© 2026 VibeFrame</small><a href="#top">Back to top ↑</a></div>
  </div></footer>;
}

function Shot({ name, alt, priority = false }) {
  return <img src={`assets/vibeframe/${name}.jpg`} alt={alt} width="588" height="1320" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />;
}

function Hero({ product }) {
  function followPointer(event) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const stage = event.currentTarget;
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--pan-x', `${((event.clientX - box.left) / box.width - .5) * 32}px`);
    stage.style.setProperty('--pan-y', `${((event.clientY - box.top) / box.height - .5) * 24}px`);
  }

  function resetPointer(event) {
    event.currentTarget.style.removeProperty('--pan-x');
    event.currentTarget.style.removeProperty('--pan-y');
  }

  return <section className="wrap hero">
    <div className="hero-copy">
      <p className="kicker">Photo collage maker for Android</p>
      <h1>{product ? <>From first photo<br />to finished collage.</> : <>Good memories.<br /><em>Make them a page.</em></>}</h1>
      <p className="lead">Turn your camera roll into photo strips, layered scrapbooks and stories worth keeping.</p>
      <div className="actions"><a className="button" href={play}>View on Google Play ↗</a><a className="text-link" href="#tour">See how it works ↓</a></div>
    </div>
    <div className="hero-art" onPointerMove={followPointer} onPointerLeave={resetPointer}>
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-print"><img src="assets/vibeframe/city-in-motion.jpg" alt="City in Motion travel scrapbook with layered photographs" width="565" height="730" /></div>
      <div className="hero-phone"><Shot name="home" alt="VibeFrame home screen with templates and social formats" priority /></div>
    </div>
  </section>;
}

function Layouts() {
  return <section className="wrap section" id="layouts">
    <h2>Find a layout for your photos.</h2>
    <div className="layout-grid">{features.map(({ key, title, copy }) => <article className={`layout-card layout-${key}`} key={key}>
      <div className="layout-image"><Shot name={key} alt={`${title} preview in VibeFrame`} /></div>
      <h3>{title}</h3><p>{copy}</p>
    </article>)}</div>
  </section>;
}

function AppTour() {
  const [selected, setSelected] = useState(0);
  const scene = scenes[selected];
  const preview = useRef(null);
  const opener = useRef(null);
  const [opened, setOpened] = useState(false);

  function openPreview(event) {
    opener.current = event.currentTarget;
    setOpened(true);
    preview.current.showModal();
  }
  return <section className="wrap section" id="tour">
    <h2>See VibeFrame in action.</h2>
    <div className="tour">
      <div className="tour-menu" aria-label="Choose an app screen">
        {scenes.map(({ label, key }, index) => <button type="button" key={key} aria-pressed={selected === index} onClick={() => setSelected(index)}>{label}</button>)}
      </div>
      <div className={`tour-view tour-${scene.key}`} aria-live="polite" key={scene.key}>
        <div><h3>{scene.title}</h3><p>{scene.copy}</p></div>
        <button className="tour-preview" type="button" onClick={openPreview} aria-label={`Enlarge ${scene.label} screenshot`}>
          <Shot name={scene.key} alt={`VibeFrame ${scene.label} screen`} />
          <span>Enlarge ↗</span>
        </button>
      </div>
    </div>
    <dialog className="screen-dialog" ref={preview} aria-labelledby="screen-title" onClose={() => {
      setOpened(false);
      opener.current?.focus();
    }}>
      <div className="screen-dialog-toolbar"><h3 id="screen-title">{scene.label} screenshot</h3><button type="button" onClick={() => preview.current.close()} autoFocus>Close</button></div>
      {opened && <img src={`assets/vibeframe/${scene.key}-detail.jpg`} alt={`Full-size VibeFrame ${scene.label} screen`} />}
    </dialog>
  </section>;
}

function Demo() {
  const [layout, setLayout] = useState('grid');
  return <section className="wrap section demo" id="layout-lab">
    <div><p className="kicker">Interactive layout demo</p><h2>Same photos. Three ways to frame them.</h2>
      <p className="lead">Switch layouts to see how crops and layers change the story.</p>
      <div className="demo-controls" aria-label="Choose a collage layout">{['grid', 'freestyle', 'story'].map((mode) => <button type="button" key={mode} aria-pressed={mode === layout} onClick={() => setLayout(mode)}>{mode}</button>)}</div>
    </div>
    <div className={`demo-stage demo-${layout}`}>
      <div className="demo-frame"><img src="assets/sparkler.jpg" alt="Sparkler at night" loading="lazy" /><img src="assets/street.jpg" alt="City street at night" loading="lazy" /></div>
    </div>
  </section>;
}

export function Site({ page, content }) {
  return <div id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Header page={page} />
    {content ? <main id="main" dangerouslySetInnerHTML={{ __html: content }} /> : <main id="main">
      <Hero product={page === 'vibeframe.html'} /><Layouts /><AppTour /><Demo />
      <section className="wrap download"><div><h2>Make your first collage.</h2><p>Pick a layout, add your photos and save it to your gallery.</p></div><a className="button" href={play}>View on Google Play ↗</a></section>
    </main>}
    <Footer />
  </div>;
}
