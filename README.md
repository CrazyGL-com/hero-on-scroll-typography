<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-on-scroll-typography/banner-full.png" alt="On Scroll Typography" width="640">
</p>

# @crazygl/hero-on-scroll-typography

A headline whose transform is driven by scroll progress through the viewport — pick an animation flavour (scale / rotate / slide / blur / combo), tune the scroll window, and the headline does the rest.

## Demo
[On Scroll Typography](https://crazygl.com/hero/on-scroll-typography)

## Install

```bash
npm install @crazygl/hero-on-scroll-typography
```

## Usage

```tsx
import OnScrollTypography from '@crazygl/hero-on-scroll-typography';

export default function Hero() {
	return (
		<OnScrollTypography
			heading="kinetic"
			animation="combo"
			scrollStart={15}
			scrollEnd={70}
		/>
	);
}
```

## Customise

- **Animation** — `animation` (scale / rotate / slide / blur / fade / combo), with `scaleAmount`, `rotateAmount`, `slideAmount`, `blurAmount`.
- **Scroll window** — `scrollStart` / `scrollEnd` (percent of the hero's viewport pass over which the effect plays) and `autoplaySeconds` (ping-pong fallback when interactivity is off / reduced motion).
- **Typography** — `textColor`, `subColor`, `fontSize`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `bgColor` or `transparentBackground`.

## Best for

- Editorial and portfolio landing pages with a scroll-told story.
- Brand statement sections where one word should command the screen.
- Long-form marketing pages that want kinetic typography between blocks.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
