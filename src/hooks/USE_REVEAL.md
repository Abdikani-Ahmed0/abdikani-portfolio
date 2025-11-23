useReveal (quick reference)
===========================

Purpose
-------
Small, safe reveal animation helper that adds a `reveal--visible` class to an element when it enters the viewport. Designed to avoid adding wrapper elements so it does not affect layout.

Files
-----
- `src/hooks/useReveal.jsx` — hook implementation
- `src/components/reveal.css` — CSS for `.reveal` and `.reveal--visible`

Quick usage
-----------
1. Add the `reveal` class to the element you want to animate.
2. Attach a ref provided by `useReveal()` to the same element.

Example (JSX):

    import useReveal from '../hooks/useReveal';

    function Card({ idx, children }) {
      const revealRef = useReveal();
      return (
        <article className="project-card reveal" ref={revealRef} style={{ '--delay': `${idx*60}ms` }}>
          {children}
        </article>
      );
    }

Hero headline example:

    <h1 ref={useReveal()} className="reveal">Hi, I’m Abdikani.</h1>

Notes & best practices
----------------------
- The hook respects `prefers-reduced-motion: reduce` and will immediately reveal elements for those users.
- Avoid adding extra wrapper DOM nodes around grid/flex children — apply `.reveal` and the ref directly to the item.
- Use the CSS variable `--delay` to stagger items: `style={{ '--delay': '120ms' }}`.
- Keep animations to opacity and transform for best performance.
- Unobserve behavior: the hook unobserves an element after it becomes visible by default. Pass options to change this behavior if needed.

API (hook)
----------
`const ref = useReveal(options)`

Options:
- `threshold` (number): IntersectionObserver threshold (default 0.06)
- `rootMargin` (string): rootMargin for IO (default '0px 0px -8% 0px')
- `once` (boolean): unobserve after reveal (default true)

If you want me to add this snippet to the root `README.md` instead or expand it into a small developer guide, say "add to root README" and I'll do it.
