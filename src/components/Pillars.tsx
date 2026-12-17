import { motion } from 'framer-motion';
import { FigureSlot } from './FigureSlot';
import type { FigureKind } from './Figure3D';
import { STUDIO } from '../data/studio';
import { TRACKS } from '../data/music';
import { PAGE_HREF } from '../lib/route';
import { playClick, playTick } from '../sound';

/**
 * The homepage's index of the work: three numbered pillars, one per job,
 * each a 3D figure, one paragraph, three highlights and a single way in.
 * The full evidence sits on the page each one links to, so the homepage
 * stays a two-minute read.
 *
 * The figures are the site's own three.js set and only load on desktop. On
 * phones and under reduced motion the fan of real thumbnails carries the
 * visual on its own.
 */

type Pillar = {
    key: keyof typeof PAGE_HREF;
    num: string;
    title: string;
    role: string;
    figure: FigureKind;
    body: string;
    highlights: (string | { text: string; href: string })[];
    thumbs: { src: string; alt: string }[];
    cta: string;
};

const videoCount = STUDIO.filter(s => s.kind === 'video').length;

const PILLARS: Pillar[] = [
    {
        key: 'build',
        num: '01',
        title: 'Build',
        role: 'AI Product Engineer',
        figure: 'ship',
        body: 'AI products shipped end to end, from spec to store listing. Six are live, and the client systems flag their own uncertainty and hand it to a human.',
        highlights: [
            'Xamio: exam timetables to calendar, launched on Product Hunt',
            'Veridic: dense documents in plain words, 16 languages, Chrome Web Store',
            'Client AI systems: contract triage and a 9-agent pipeline, with demos',
        ],
        thumbs: [
            { src: '/xamio_thumbnail.webp', alt: 'Xamio' },
            { src: '/veridic_thumbnail.webp', alt: 'Veridic' },
            { src: '/tasker_thumbnail.webp', alt: 'Tasker' },
        ],
        cta: 'See the builds',
    },
    {
        key: 'motion',
        num: '02',
        title: 'Motion',
        role: 'AI Video Creator',
        figure: 'film',
        body: `Paid motion graphics built in code, full self-initiated ad campaigns, and cinematic AI film. ${STUDIO.length} pieces, ${videoCount} of them video.`,
        highlights: [
            { text: 'Same Blood: an AI micro-drama in production, watch the first four scenes', href: '#/motion/same-blood' },
            'Ziafam: five commissioned motion graphics, rendered from React',
            'Golden Morn and Ashion: complete campaigns, film plus stills',
        ],
        thumbs: [
            { src: '/studio/mg-ctrl-z.webp', alt: 'Ctrl+Z motion graphic' },
            { src: '/studio/goldenmorn-ad.webp', alt: 'Golden Morn ad' },
            { src: '/studio/same-blood-s1.webp', alt: 'Same Blood, scene 1' },
        ],
        cta: 'Open the studio',
    },
    {
        key: 'music',
        num: '03',
        title: 'Music',
        role: 'AI Creative Specialist',
        figure: 'wave',
        body: `${TRACKS.length} original songs. I write the lyrics and the arrangement directions, and the model performs them. Some got music videos too.`,
        highlights: [
            'Lyrics and arrangement directions written by me, line by line',
            'Soul, Afrobeats, folk and cinematic, in English, Pidgin and French',
            'Finished music videos for three of the tracks',
        ],
        thumbs: [
            { src: '/music/one-more-day-video.webp', alt: 'One More Day music video' },
            { src: '/music/go-well-video.webp', alt: 'Go Well music video' },
            { src: '/music/empty-glass-of-maybe-video.webp', alt: 'Empty Glass of Maybe music video' },
        ],
        cta: 'Play the tracks',
    },
];

export function Pillars() {
    return (
        <section className="pillars" id="work" aria-label="The work">
            {PILLARS.map((p, i) => (
                <article className={`pillar${i % 2 ? ' is-flip' : ''}`} key={p.key} id={`pillar-${p.key}`}>
                    <a
                        href={PAGE_HREF[p.key]}
                        className="pillar-visual"
                        aria-label={`${p.cta}: ${p.title}`}
                        onMouseEnter={playTick}
                        onClick={playClick}
                    >
                        <div className="pillar-fan" aria-hidden>
                            {p.thumbs.map((t, k) => (
                                <img key={t.src} src={t.src} alt="" loading="lazy" decoding="async" style={{ ['--k' as string]: k }} />
                            ))}
                        </div>
                        <FigureSlot kind={p.figure} className="pillar-fig" />
                    </a>

                    <motion.div
                        className="pillar-copy"
                        initial={{ opacity: 0, y: 36 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="pillar-num">{p.num}</span>
                        <h2 className="pillar-title">{p.title}</h2>
                        <span className="mono-label">{p.role}</span>
                        <p className="pillar-body">{p.body}</p>
                        <ul className="pillar-list">
                            {p.highlights.map(h =>
                                typeof h === 'string' ? (
                                    <li key={h}>{h}</li>
                                ) : (
                                    <li key={h.href}>
                                        <a href={h.href} onMouseEnter={playTick} onClick={playClick}>
                                            {h.text}
                                        </a>
                                    </li>
                                )
                            )}
                        </ul>
                        <a href={PAGE_HREF[p.key]} className="btn btn-primary" onMouseEnter={playTick} onClick={playClick}>
                            {p.cta} <span aria-hidden>→</span>
                        </a>
                    </motion.div>
                </article>
            ))}
        </section>
    );
}
