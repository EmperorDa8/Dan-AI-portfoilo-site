import { useRef, useState, type ReactNode } from 'react';
import { getLenis } from '../lib/scroll';
import { playClick, playTick } from '../sound';

/**
 * Same Blood — the micro-drama in production.
 *
 * It gets its own section rather than a tile because it is a different kind of
 * claim: not one good shot but a written, cast and edited scene. The player
 * carries the scenes; the rows under it show how the same two faces survive
 * every clip, using the actual working files (rejected face tests included).
 *
 * A new scene is one more entry in SCENES, plus the Status line in FACTS.
 * The full episode goes out on ASH TV, Dan's channel on RadTV.
 *
 * Shareable at #/motion/same-blood.
 */

const DIR = '/studio/same-blood';

const SCENES = [
    {
        id: 'same-blood-s1',
        label: 'Scene 1',
        runtime: '2:04',
        note: "Violet wakes to an email that could change everything. Tracy won't look at her own phone.",
    },
    {
        id: 'same-blood-s2',
        label: 'Scene 2',
        runtime: '1:25',
        note: "Burnt toast, a voice note to Mum, and Tracy alone with Dad's photo.",
    },
    {
        id: 'same-blood-s3',
        label: 'Scene 3',
        runtime: '1:41',
        note: 'First day. Auntie Okonjo on the walkway, a promise on the top deck, and the tower at the end of the ride.',
    },
    {
        id: 'same-blood-s4',
        label: 'Scene 4',
        runtime: '1:01',
        note: 'The graduate desk, and Jason Adebayo. Violet is the fun one; Tracy reads the emails.',
    },
];

const FACES = [
    { id: 'tracy-a', name: 'Tracy', locked: true },
    { id: 'tracy-b', name: 'Tracy', locked: false },
    { id: 'tracy-c', name: 'Tracy', locked: false },
    { id: 'tracy-d', name: 'Tracy', locked: false },
    { id: 'violet-a', name: 'Violet', locked: true },
    { id: 'violet-b', name: 'Violet', locked: false },
    { id: 'violet-c', name: 'Violet', locked: false },
];

const FACTS: [string, ReactNode][] = [
    ['Format', 'Vertical 9:16, five-episode series'],
    ['Status', 'Episode 1: four of six scenes cut'],
    [
        'Full episode',
        <>
            Episode 1 in full is coming to ASH TV, my channel on{' '}
            <a href="https://radtv.com" target="_blank" rel="noopener noreferrer">
                RadTV ↗
            </a>
        </>,
    ],
    ['My part', 'Story, script, casting, direction, voices, edit'],
    ['Tools', 'Soul 2.0, Nano Banana Pro, GPT Image 2.5, HappyWan, ElevenLabs, FilmCraft'],
];

export function SameBlood() {
    const playerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [current, setCurrent] = useState(0);
    const [started, setStarted] = useState(false);
    const scene = SCENES[current];

    const play = (i: number) => {
        playClick();
        setStarted(true);
        if (i === current) void videoRef.current?.play().catch(() => {});
        // Otherwise the new scene's <video> mounts with autoPlay set.
        else setCurrent(i);

        // On phones the picker sits below the player, so bring it back.
        const el = playerRef.current;
        if (!el || el.getBoundingClientRect().top >= 0) return;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(el, { offset: -90 });
        else el.scrollIntoView({ block: 'center' });
    };

    // A finished scene hands over to the next one's play button; nothing
    // starts on its own.
    const handleEnded = () => {
        if (current + 1 >= SCENES.length) return;
        setStarted(false);
        setCurrent(current + 1);
    };

    return (
        <section className="sb-section" id="same-blood" aria-labelledby="sb-title">
            <div className="sb-hero">
                <div className="sb-player" ref={playerRef}>
                    <video
                        key={scene.id}
                        ref={videoRef}
                        src={`/studio/${scene.id}.mp4`}
                        poster={`/studio/${scene.id}.webp`}
                        autoPlay={started}
                        preload="none"
                        playsInline
                        controls={started}
                        onPlay={() => setStarted(true)}
                        onEnded={handleEnded}
                        aria-label={`Same Blood, episode 1, ${scene.label.toLowerCase()}`}
                    />
                    {!started && (
                        <button type="button" className="sb-play" onClick={() => play(current)} onMouseEnter={playTick}>
                            <span className="sb-play-icon" aria-hidden>
                                ▶
                            </span>
                            <span>
                                Play {scene.label.toLowerCase()} <small>{scene.runtime}, with sound</small>
                            </span>
                        </button>
                    )}
                </div>

                <div className="sb-copy">
                    <span className="mono-label">
                        <span className="pulse-dot" /> AI micro-drama, in production
                    </span>
                    <h2 className="section-title" id="sb-title">
                        Same <em>Blood.</em>
                    </h2>
                    <p className="sb-logline">
                        Two British-Nigerian sisters fight their way out of a South London estate and into a glass tower
                        in the City, then lose each other over the one man they both fall for.
                    </p>
                    <ul className="sb-scenes" aria-label="Episode 1 scenes">
                        {SCENES.map((sc, i) => (
                            <li key={sc.id}>
                                <button
                                    type="button"
                                    aria-current={i === current ? 'true' : undefined}
                                    onClick={() => play(i)}
                                    onMouseEnter={playTick}
                                >
                                    <img src={`/studio/${sc.id}.webp`} alt="" width={720} height={1280} loading="lazy" decoding="async" />
                                    <span>
                                        <strong>
                                            {sc.label} <small>{sc.runtime}</small>
                                        </strong>
                                        {sc.note}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <dl className="sb-facts">
                        {FACTS.map(([k, v]) => (
                            <div key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            <div className="sb-making">
                <h3 className="sb-making-title">How the sisters stay the same people in every shot</h3>

                <div className="sb-row">
                    <div className="sb-row-copy">
                        <h4>Cast the faces</h4>
                        <p>Seven tests, two kept. They had to read as sisters but never as twins.</p>
                    </div>
                    <ul className="sb-strip is-faces">
                        {FACES.map(f => (
                            <li key={f.id} className={f.locked ? 'is-locked' : undefined}>
                                <img
                                    src={`${DIR}/face-${f.id}.webp`}
                                    alt={`${f.name} face test${f.locked ? ', the one kept' : ', not used'}`}
                                    width={300}
                                    height={400}
                                    loading="lazy"
                                    decoding="async"
                                />
                                {f.locked && <span className="sb-tag">{f.name}</span>}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="sb-row">
                    <div className="sb-row-copy">
                        <h4>Lock the wardrobe</h4>
                        <p>One sheet per sister: front, back and close-up. Every later image is built from it.</p>
                    </div>
                    <ul className="sb-strip is-sheets">
                        {['Tracy', 'Violet'].map(n => (
                            <li key={n}>
                                <img
                                    src={`${DIR}/sheet-${n.toLowerCase()}.webp`}
                                    alt={`${n} character sheet: front, back and close-up`}
                                    width={900}
                                    height={502}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="sb-row">
                    <div className="sb-row-copy">
                        <h4>Build each room once</h4>
                        <p>Every set starts empty, from three angles, so the furniture and Dad&apos;s photo hold still from shot to shot.</p>
                    </div>
                    <ul className="sb-strip is-tall is-rooms">
                        {[
                            ['room-master', 'Empty bedroom seen from the doorway'],
                            ['room-coverage', 'Empty bedroom seen across the beds'],
                            ['room-windowsill', "Dad's framed photo on the bedroom windowsill"],
                            ['kitchen-master', 'Empty kitchen looking towards the window'],
                            ['kitchen-reverse', 'Empty kitchen looking back to the door'],
                            ['kitchen-shelf', "Dad's framed photo on the kitchen shelf"],
                        ].map(([f, alt]) => (
                            <li key={f}>
                                <img src={`${DIR}/${f}.webp`} alt={alt} width={420} height={752} loading="lazy" decoding="async" />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="sb-row">
                    <div className="sb-row-copy">
                        <h4>Approve stills before video</h4>
                        <p>Scene 1&apos;s five storyboard frames, signed off before any clip was generated. The finished scene was cut from six.</p>
                    </div>
                    <ul className="sb-strip is-tall">
                        {[
                            ['frame-a', 'Storyboard: both sisters asleep at dawn'],
                            ['frame-b', 'Storyboard: Violet sits up with her phone'],
                            ['frame-c', 'Storyboard: Violet reads the email'],
                            ['frame-d', 'Storyboard: Tracy reaches for her phone under the pillow'],
                            ['frame-e', 'Storyboard: the sisters talk on the bed'],
                        ].map(([f, alt]) => (
                            <li key={f}>
                                <img src={`${DIR}/${f}.webp`} alt={alt} width={420} height={752} loading="lazy" decoding="async" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
