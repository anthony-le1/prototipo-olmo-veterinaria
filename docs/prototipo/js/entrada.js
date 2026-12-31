/* la entrada solo se ve al llegar al inicio y si la persona no pidió menos movimiento */
(function(h){var v=location.hash.slice(1);if((!v||v==='inicio')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)h.classList.add('intro')})(document.documentElement)
