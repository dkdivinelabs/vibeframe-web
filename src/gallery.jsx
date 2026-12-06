import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

function GalleryControls({ track, links }) {
  const [canMove, setCanMove] = useState({ back: false, forward: false });

  useEffect(() => {
    const sync = () => {
      const { scrollLeft, clientWidth, scrollWidth } = track;
      setCanMove({ back: scrollLeft > 3, forward: scrollWidth - clientWidth - scrollLeft > 3 });
    };
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener('scroll', sync, { passive: true });
    const jump = (event) => {
      const link = event.currentTarget;
      const slide = document.getElementById(link.hash.slice(1));
      if (!slide) return;
      event.preventDefault();
      const offset = slide.getBoundingClientRect().left - track.getBoundingClientRect().left;
      track.scrollBy({ left: offset });
    };
    links.forEach((link) => link.addEventListener('click', jump));
    sync();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', sync);
      links.forEach((link) => link.removeEventListener('click', jump));
    };
  }, [links, track]);

  const move = (direction) => {
    const width = track.firstElementChild.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * (width + gap) });
  };

  return <>
    <button type="button" onClick={() => move(-1)} disabled={!canMove.back} aria-label="Previous app screen">←</button>
    <button type="button" onClick={() => move(1)} disabled={!canMove.forward} aria-label="Next app screen">→</button>
  </>;
}

const controls = document.querySelector('.scene-controls');
const track = document.querySelector('.showcase-track');
if (controls && track) {
  const links = document.querySelectorAll('.scene-nav a');
  createRoot(controls).render(<GalleryControls track={track} links={links} />);
}
