import { useEffect, useRef, useState } from 'react';
import { getLenis } from './scroll';

/**
 * Four pages on hash routes: the homepage is the short pitch, and Build,
 * Motion and Music hold the full evidence. Hash routes need no server
 * rewrites, so the site still deploys as plain static files.
 *
 * `#/build` is a page; `#contact` (no slash) is still an in-page anchor. An
 * anchor that only exists on the homepage, followed from a subpage, lands on
 * the homepage and scrolls there.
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
            const isAnchor = hash.length > 1 && !hash.startsWith('#/');
            if (!isAnchor && (next !== current.current || hash === '#/' || hash === '')) scrollTop();
            current.current = next;
            setRoute(next);
            // An anchor followed from another page: wait for the homepage to
            // render, then go to it.
            if (isAnchor) {
                requestAnimationFrame(() =>
                    requestAnimationFrame(() => {
                        const el = document.querySelector(hash);
                        if (!el) return;
                        const lenis = getLenis();
                        if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, immediate: true, force: true });
                        else el.scrollIntoView();
                    })
                );
            }
        };
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    return route;
}
