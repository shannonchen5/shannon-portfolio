# Runner card hover

All three runner layers transition `transform` for `.9s` with `cubic-bezier(.2, .7, .2, 1)`.

Set the rest transforms in CSS, not as SVG `transform` attributes, or the layers jump. Only animate `transform`.

## Rest

- streak: `translate(-250px, 10px)`
- mid: `translate(-75px, 4px)`
- core: `translate(0, 0)`

## Pointer over the image

The shift runs while the pointer is inside that runner’s image, from any side. Leaving the image returns the rest position. The artwork does not take pointer hits, so type and buttons on top of it still receive clicks. This is every grainy runner: the hero, the footer, the contact accent, the runner card, and the style-guide figures.

Card and footer runners:

- streak: `translateX(-60px)`
- mid: `translateX(-26px)`
- core: `translateX(10px)`

Hero, footer-band, and accent runners use the same timing on the wide viewBox:

- streak: `translate(-6%, 0)` from `translate(-25%, 1%)`
- mid: `translate(-2%, 0)` from `translate(-7.5%, 0.5%)`
- core: `translate(1%, 0)` from `translate(0, 0)`

## CTA

The label is a non-interactive secondary glass button with the arrow. The frost matches the hero, sometimes with a faint wash. Hovering or focusing the card uses the same button hover: scale `1.035`, the highlight slides, and the arrow moves `5px`.

## Reduced motion

When `prefers-reduced-motion: reduce` is set, remove the transitions. Leave the rest positions in place.
