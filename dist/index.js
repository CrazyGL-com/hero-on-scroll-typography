import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useScrollProgress, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function mapWindow(raw, startPct, endPct) {
    const s = Math.max(0, Math.min(1, startPct / 100));
    const e = Math.max(s + 1e-3, Math.min(1, endPct / 100));
    return Math.max(0, Math.min(1, (raw - s) / (e - s)));
}
function OnScrollTypographyHero(props) {
    const { rootRef, reducedMotion, interactivity, heading = 'kinetic', subheading = '', animation = 'combo', scaleAmount = 2.4, rotateAmount = 22, slideAmount = 220, blurAmount = 14, scrollStart = 15, scrollEnd = 70, autoplaySeconds = 4, textColor = '#ffffff', subColor = '#9aa1ad', fontSize = 140, headingFontFamily = 'Inter', headingFontWeight = '800', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '800';
    useHeroReady(props);
    const scrollP = useScrollProgress(rootRef);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const hRef = React.useRef(null);
    const subRef = React.useRef(null);
    const autoPRef = React.useRef(0);
    const autoDirRef = React.useRef(1);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        // Scroll mode: drive p directly from viewport scroll progress, no
        // auto-cycle override. Interactivity=none: drive p from a ping-pong
        // autoplay so the effect remains visible in static contexts.
        let p;
        if (interactivity === 'none' || reducedMotion) {
            const dur = Math.max(0.5, Number(autoplaySeconds) || 4);
            autoPRef.current += (autoDirRef.current * delta) / dur;
            if (autoPRef.current >= 1) {
                autoPRef.current = 1;
                autoDirRef.current = -1;
            }
            else if (autoPRef.current <= 0) {
                autoPRef.current = 0;
                autoDirRef.current = 1;
            }
            p = autoPRef.current;
        }
        else {
            p = mapWindow(scrollP, scrollStart, scrollEnd);
        }
        const e = easeInOut(p);
        const useScale = animation === 'combo' || animation === 'scale';
        const useRotate = animation === 'combo' || animation === 'rotate';
        const useSlide = animation === 'combo' || animation === 'slide';
        const useBlur = animation === 'combo' || animation === 'blur';
        const useFade = animation === 'fade';
        // Monotonic mapping: p ∈ [0,1] sweeps the whole effect once across
        // the scroll window — start state at p=0, end state at p=1. (No
        // bell-shape — that was the "looping animation" feel.)
        const scale = useScale ? 1 + (scaleAmount - 1) * e : 1;
        const rot = useRotate ? (e - 0.5) * 2 * rotateAmount : 0;
        const sl = useSlide ? (e - 0.5) * 2 * slideAmount : 0;
        const blur = useBlur ? (1 - e) * blurAmount : 0;
        const opacity = useFade ? e : 1;
        if (hRef.current) {
            hRef.current.style.transform = `translateX(${sl}px) scale(${scale}) rotate(${rot}deg)`;
            hRef.current.style.filter = blur > 0.01 ? `blur(${blur}px)` : '';
            hRef.current.style.opacity = `${opacity}`;
        }
        if (subRef.current) {
            subRef.current.style.opacity = `${0.7 * (useFade ? e : 1)}`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-ost-wrap", children: [_jsx("div", { ref: hRef, className: "crazygl-ost-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px`, color: textColor }, children: heading }), String(subheading).trim() ? _jsx("div", { ref: subRef, className: "crazygl-ost-sub", style: { color: subColor }, children: subheading }) : null] }) })] }));
}
export default function OnScrollTypography(props) { return _jsx(CrazyGLWrapper, { hero: OnScrollTypographyHero, metadata: metadata, ...props }); }
export { metadata };
