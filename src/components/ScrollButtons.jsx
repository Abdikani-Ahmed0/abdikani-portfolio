// src/components/ScrollButtons.jsx
import React, { useEffect, useState, useCallback, useRef } from 'react';
import './scroll-buttons.css';

export default function ScrollButtons() {
  const [showTop, setShowTop] = useState(false);
  // start hidden until we compute whether the page is scrollable
  const [showBottom, setShowBottom] = useState(false);
  const scrollElRef = useRef(null);

  // Detect best scroll container
  const findScrollContainer = () => {
    // 1) prefer #main if it's scrollable
    const main = document.querySelector('#main');
    if (main && main.scrollHeight > main.clientHeight) return main;

    // 2) search for first element with overflow that actually scrolls
    const all = Array.from(document.querySelectorAll('body, html, *'));
    for (const el of all) {
      try {
        const style = getComputedStyle(el);
        const oy = style.overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) {
          return el;
        }
      } catch (e) {
        // ignore inaccessible elements
      }
    }

    // 3) fallback to document scrolling element
    return document.scrollingElement || document.documentElement || document.body;
  };

  const checkVisibility = useCallback((container) => {
    const el = container || scrollElRef.current || document.scrollingElement || document.documentElement;
    const isWindowLike = el === document.scrollingElement || el === document.documentElement || el === document.body;
    const scrollTop = isWindowLike ? (window.scrollY || window.pageYOffset) : (el.scrollTop || 0);
    const viewport = isWindowLike ? (window.innerHeight || document.documentElement.clientHeight) : el.clientHeight;
    const scrollHeight = isWindowLike ? (document.body.scrollHeight || document.documentElement.scrollHeight) : el.scrollHeight;

    // show top button after a modest scroll distance (works better on shorter pages)
    setShowTop(scrollTop > 160);

    // show bottom only if there's actually more content to scroll to
    const canScroll = scrollHeight > viewport + 20;
    setShowBottom(canScroll && (scrollTop + viewport < scrollHeight - 60));
  }, []);

  useEffect(() => {
    const scrollContainer = findScrollContainer();
    scrollElRef.current = scrollContainer;

    // initial check
    checkVisibility(scrollContainer);

    const isWindowLike = scrollContainer === document.scrollingElement || scrollContainer === document.documentElement || scrollContainer === document.body;

    const onScroll = () => checkVisibility(scrollContainer);
    const onResize = () => checkVisibility(scrollContainer);

    if (isWindowLike) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
    } else {
      scrollContainer.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
    }

    return () => {
      if (isWindowLike) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      } else {
        try {
          scrollContainer.removeEventListener('scroll', onScroll);
        } catch (e) {
          // no-op
        }
        window.removeEventListener('resize', onResize);
      }
    };
  }, [checkVisibility]);

  const scrollTop = () => {
    const el = scrollElRef.current || document.scrollingElement || document.documentElement || document.body;
    const isWindowLike = el === document.scrollingElement || el === document.documentElement || el === document.body;
    if (isWindowLike) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      el.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollBottom = () => {
    const el = scrollElRef.current || document.scrollingElement || document.documentElement || document.body;
    const isWindowLike = el === document.scrollingElement || el === document.documentElement || el === document.body;
    if (isWindowLike) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  };

  const onKey = (e, fn) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <>
      <button
        type="button"
        className={`scroll-btn scroll-top ${showTop ? 'show' : 'hide'}`}
        onClick={scrollTop}
        onKeyDown={(e) => onKey(e, scrollTop)}
        aria-label="Scroll to top"
        title="Top"
      >
        ▲
      </button>

      <button
        type="button"
        className={`scroll-btn scroll-bottom ${showBottom ? 'show' : 'hide'}`}
        onClick={scrollBottom}
        onKeyDown={(e) => onKey(e, scrollBottom)}
        aria-label="Scroll to bottom"
        title="Bottom"
      >
        ▼
      </button>
    </>
  );
}
