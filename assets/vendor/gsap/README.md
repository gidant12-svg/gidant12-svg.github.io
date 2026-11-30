# GSAP (vendored)

Version: **3.15.1**, copied unmodified from the `gsap` npm package (`dist/*.min.js`).
License: GreenSock Standard "no charge" license — https://gsap.com/standard-license
(since 3.13 every plugin, including ScrollSmoother, SplitText, MorphSVG, DrawSVG and ScrambleText, is free to use).

Files here: core (`gsap.min.js`) plus ScrollTrigger, ScrollSmoother, SplitText, MorphSVGPlugin,
DrawSVGPlugin, Flip, MotionPathPlugin, Draggable and ScrambleTextPlugin.

Every page loads them with `defer` in `<head>`, followed by `assets/motion.js`, which registers the plugins.
Nothing on the site is animated yet.

## Using it on a page
Write page animations in a deferred script (or inside a `DOMContentLoaded` listener) so they run after GSAP:

```html
<script defer>
  /* gsap, ScrollTrigger, SplitText, … are globals here and already registered */
</script>
```

Inline `<script>` tags are not deferred by the `defer` attribute, so use `document.addEventListener('DOMContentLoaded', () => { … })` there.

`html { scroll-behavior: smooth }` in `site.css` is fine with ScrollTrigger (it switches to `auto` while measuring).
ScrollSmoother needs its own wrapper markup (`#smooth-wrapper > #smooth-content`) and should be created only on pages
designed for it; remove or override the CSS smooth scrolling on those pages.

## Updating
1. `npm pack gsap@latest` and extract it.
2. Copy the same ten `package/dist/*.min.js` files over the ones here.
3. Bump the `?v=` number on the GSAP `<script>` tags in every page (search for `vendor/gsap`).
