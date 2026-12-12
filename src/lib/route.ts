import { useEffect, useRef, useState } from 'react';
import { getLenis } from './scroll';

/**
 * Four pages on hash routes: the homepage is the short pitch, and Build,
 * Motion and Music hold the full evidence. Hash routes need no server
 * rewrites, so the site still deploys as plain static files.
 *
 * `#/build` is a page; `#contact` (no slash) is still an in-page anchor. An
 * anchor that only exists on the homepage, followed from a subpage, lands on
 * the homepage and scrolls there. `#/motion/same-blood` is both: a page, then
 * a section on it, so one piece of work can be shared as a link.
 */
export type Route = 'home' | 'build' | 'motion' | 'music';

export const PAGE_HREF: Record<Exclude<Route, 'home'>, string> = {
    build: '#/build',
    motion: '#/motion',
    music: '#/music',
};

function parse(): Route {
    const m = window.location.hash.match(/^#\/(build|motion|music)\b/);
    return (m?.[1] as Route | undefined) ?? 'home';
}

/** The section named by the hash, if any: `#bio` → bio, `#/motion/x` → x. */
function sectionId(): string | null {
    const hash = window.location.hash;
    if (hash.length < 2) return null;
    if (!hash.startsWith('#/')) return hash.slice(1);
    return hash.match(/^#\/\w+\/([\w-]+)$/)?.[1] ?? null;
}

/** Waits for the page to render, then goes to the section. */
function scrollToSection(id: string) {
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            const el = document.getElementById(id);
            if (!el) return;
            const lenis = getLenis();
            // Lenis caches the page height; a new page means a new limit.
            lenis?.resize();
            // Sections on subpages carry their own top padding, so they can sit
            // higher and fit more of the work on the first screen.
            const offset = window.location.hash.startsWith('#/') ? -10 : -80;
            if (lenis) lenis.scrollTo(el, { offset, immediate: true, force: true });
            else el.scrollIntoView();
        })
    );
}

function scrollTop() {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
}

export function useRoute(): Route {
    const [route, setRoute] = useState<Route>(parse);
    const current = useRef(route);

    useEffect(() => {
        const onHash = () => {
            const next = parse();
            const hash = window.location.hash;
            const section = sectionId();
            if (!section && (next !== current.current || hash === '#/' || hash === '')) scrollTop();
            current.current = next;
            setRoute(next);
            if (section) scrollToSection(section);
        };
        // Opened from a shared link straight to a section.
        const first = sectionId();
        if (first && window.location.hash.startsWith('#/')) scrollToSection(first);
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    return route;
}
