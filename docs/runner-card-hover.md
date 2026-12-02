# Runner card hover

All three runner layers transition `transform` for `.9s` with `cubic-bezier(.2, .7, .2, 1)`.

Set the rest transforms in CSS, not as SVG `transform` attributes, or the layers jump. Only animate `transform`.

## Rest

- streak: `translate(-250px, 10px)`
- mid: `translate(-75px, 4px)`
- core: `translate(0, 0)`

## Hover and focus

- streak: `translateX(-60px)`
- mid: `translateX(-26px)`
- core: `translateX(10px)`

## CTA

The label is a non-interactive secondary glass button with the arrow. The frost matches the hero, sometimes with a faint wash. Hovering or focusing the card uses the same button hover: scale `1.035`, the highlight slides, and the arrow moves `5px`.

## Reduced motion

When `prefers-reduced-motion: reduce` is set, remove the transitions. Leave the rest positions in place.
