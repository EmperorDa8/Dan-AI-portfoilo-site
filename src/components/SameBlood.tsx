import { useRef, useState } from 'react';
import { playClick, playTick } from '../sound';

/**
 * Same Blood — the micro-drama in production.
 *
 * It gets its own section rather than a tile because it is a different kind of
 * claim: not one good shot but a written, cast and edited scene. The player
 * carries the scene; the rows under it show how the same two faces survive six
 * clips, using the actual working files (rejected face tests included).
 *
 * Shareable at #/motion/same-blood.
 */

const DIR = '/studio/same-blood';

const FACES = [
    { id: 'tracy-a', name: 'Tracy', locked: true },
    { id: 'tracy-b', name: 'Tracy', locked: false },
    { id: 'tracy-c', name: 'Tracy', locked: false },
    { id: 'tracy-d', name: 'Tracy', locked: false },
    { id: 'violet-a', name: 'Violet', locked: true },
    { id: 'violet-b', name: 'Violet', locked: false },
    { id: 'violet-c', name: 'Violet', locked: false },
];

const FACTS = [
    ['Format', 'Vertical 9:16, five-episode series'],
    ['Status', 'Episode 1, scene 1 cut. Scene 2 in progress'],
    ['My part', 'Story, script, casting, direction, voices, edit'],
    ['Tools', 'Soul 2.0, Nano Banana Pro, HappyWan, ElevenLabs, FilmCraft'],
];

export function SameBlood() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);

    const start = () => {
        playClick();
        setStarted(true);
        const v = videoRef.current;
        if (!v) return;
        v.controls = true;
        v.focus();
        void v.play().catch(() => {});
    };

    return (
        <section className="sb-section" id="same-blood" aria-labelledby="sb-title">
            <div className="sb-hero">
                <div className="sb-player">
                    <video
                        ref={videoRef}
                        src="/studio/same-blood-s1.mp4"
                        poster="/studio/same-blood-s1.webp"
                        preload="none"
                        playsInline
                        controls={started}
                        onPlay={() => setStarted(true)}
                        aria-label="Same Blood, episode 1, scene 1"
                    />
                    {!started && (
                        <button type="button" className="sb-play" onClick={start} onMouseEnter={playTick}>
                            <span className="sb-play-icon" aria-hidden>
                                ▶
                            </span>
                            <span>
                                Play scene 1 <small>2:04, with sound</small>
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
                    <p className="sb-scene">
                        In the opening scene, Violet wakes to an email that could change everything, and Tracy
                        won&apos;t look at her own phone.
                    </p>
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
                        <h4>Build the room once</h4>
                        <p>An empty bedroom from three angles, so the window, the beds and Dad&apos;s photo never move.</p>
                    </div>
                    <ul className="sb-strip is-tall is-three">
                        {[
                            ['room-master', 'Empty bedroom seen from the doorway'],
                            ['room-coverage', 'Empty bedroom seen across the beds'],
                            ['room-windowsill', "Dad's framed photo on the windowsill"],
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
                        <p>Five storyboard frames, signed off before any clip was generated. The scene was cut from six clips.</p>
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
