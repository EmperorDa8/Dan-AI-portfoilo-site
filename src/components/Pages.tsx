import type { ReactNode } from 'react';
import { Products } from './Products';
import { XamioCase } from './XamioCase';
import { VeridicCase } from './VeridicCase';
import { PromptSystemsCase } from './PromptSystemsCase';
import { SystemsLab } from './SystemsLab';
import { TechStack } from './TechStack';
import { Ascii } from './Ascii';
import { Reel } from './Reel';
import { SameBlood } from './SameBlood';
import { Studio } from './Studio';
import { Music } from './Music';
import { PAGE_HREF } from '../lib/route';
import { playClick, playTick } from '../sound';

/**
 * The three detail pages behind the homepage's 01 / 02 / 03. Everything that
 * used to make the homepage thirty screens long lives here now, unchanged:
 * a recruiter gets the pitch on the homepage, and anyone who wants the proof
 * is one click from all of it.
 */

type PageMeta = { num: string; title: ReactNode; role: string; lede: string };

function PageHeader({ num, title, role, lede }: PageMeta) {
    return (
        <header className="page-head">
            <a href="#/" className="page-back mono-label" onMouseEnter={playTick} onClick={playClick}>
                <span aria-hidden>←</span> Home
            </a>
            <div className="page-head-row">
                <span className="page-num">{num}</span>
                <div>
                    <span className="mono-label">{role}</span>
                    <h1 className="page-title">{title}</h1>
                    <p className="page-lede">{lede}</p>
                </div>
            </div>
        </header>
    );
}

const ORDER = [
    { key: 'build', num: '01', label: 'Build' },
    { key: 'motion', num: '02', label: 'Motion' },
    { key: 'music', num: '03', label: 'Music' },
] as const;

/** The last thing on each page: the next page, then the way home. */
function NextPage({ current }: { current: (typeof ORDER)[number]['key'] }) {
    const i = ORDER.findIndex(p => p.key === current);
    const next = ORDER[(i + 1) % ORDER.length];
    return (
        <nav className="page-next" aria-label="Next page">
            <span className="mono-label">Next</span>
            <a href={PAGE_HREF[next.key]} className="page-next-link" onMouseEnter={playTick} onClick={playClick}>
                <span className="page-next-num">{next.num}</span> {next.label} <span aria-hidden>→</span>
            </a>
            <a href="#/" className="btn btn-ghost" onMouseEnter={playTick} onClick={playClick}>
                Back to home
            </a>
        </nav>
    );
}

export function BuildPage() {
    return (
        <>
            <PageHeader
                num="01"
                role="AI Product Engineer"
                title={
                    <>
                        Build. <em>Shipped, not mocked up.</em>
                    </>
                }
                lede="Live products, full case studies and the client AI systems behind them, with demos you can try. Everything here is launched, in use or in a public repo."
            />
            <Products />
            <XamioCase />
            <VeridicCase />
            <PromptSystemsCase />
            <SystemsLab />
            <section className="band">
                <Ascii />
                <div className="band-inner">
                    <h2 className="band-title">
                        Unfamiliar domain on Monday, <em>deployed by Friday.</em>
                    </h2>
                    <p className="band-note">
                        Trade finance, contract review, legal fine print, exam scheduling, game asset pipelines — the
                        pattern is the same: learn the domain fast enough to make the right architectural calls, then
                        ship.
                    </p>
                </div>
            </section>
            <TechStack />
            <NextPage current="build" />
        </>
    );
}

export function MotionPage() {
    return (
        <>
            <PageHeader
                num="02"
                role="AI Video Creator"
                title={
                    <>
                        Motion. <em>Every frame is mine.</em>
                    </>
                }
                lede="Client motion graphics built in code, self-initiated ad campaigns and cinematic AI film. Start with the 21-second reel, then watch the first two scenes of Same Blood, the micro-drama I'm making now."
            />
            <Reel />
            <div className="screening">
                <SameBlood />
                <Studio />
            </div>
            <NextPage current="motion" />
        </>
    );
}

export function MusicPage() {
    return (
        <>
            <PageHeader
                num="03"
                role="AI Creative Specialist"
                title={
                    <>
                        Music. <em>I write the words.</em>
                    </>
                }
                lede="Original songs: I write the lyrics and the arrangement directions, and the model performs them. Play the tracks, read the sheets, watch the videos."
            />
            <div className="screening">
                <Music />
            </div>
            <NextPage current="music" />
        </>
    );
}
