# Runner card hover

All three runner layers transition `transform` for `.9s` with `cubic-bezier(.2, .7, .2, 1)`.

Set the rest transforms in CSS, not as SVG `transform` attributes, or the layers jump. Only animate `transform` and the CTA line `width`.

## Rest

- streak: `translate(-250px, 10px)`
- mid: `translate(-75px, 4px)`
- core: `translate(0, 0)`

## Hover and focus

- streak: `translateX(-60px)`
- mid: `translateX(-26px)`
- core: `translateX(10px)`

## CTA line

The line grows from `56px` to `132px` over `.5s` with the same easing.

## Reduced motion

When `prefers-reduced-motion: reduce` is set, remove the transitions. Leave the rest positions in place.
