/* GSAP setup for every page. Loaded with `defer` after the files in assets/vendor/gsap/.
   Only registers the plugins: nothing is animated here. Page animations go in their own deferred scripts. */
(function () {
  if (!window.gsap) return;                       // GSAP failed to load: leave the page as it is
  var names = ['ScrollTrigger', 'ScrollSmoother', 'SplitText', 'MorphSVGPlugin', 'DrawSVGPlugin',
               'Flip', 'MotionPathPlugin', 'Draggable', 'ScrambleTextPlugin'];
  var plugins = names.map(function (n) { return window[n]; }).filter(Boolean);
  gsap.registerPlugin.apply(gsap, plugins);
  if (plugins.length !== names.length && window.console) {
    console.warn('GSAP: missing plugins', names.filter(function (n) { return !window[n]; }));
  }
})();
