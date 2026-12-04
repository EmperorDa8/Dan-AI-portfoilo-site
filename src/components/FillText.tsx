import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/**
 * A statement that fills in word by word as it scrolls through the screen:
 * each word starts faint and darkens over its own slice of the scroll. Under
 * reduced motion framer-motion still resolves the transforms, so the text is
 * readable at any scroll position once it reaches the middle of the screen.
 */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, range, [0.16, 1]);
    return (
        <motion.span className="fill-word" style={{ opacity }}>
            {children}
        </motion.span>
    );
}

export function FillText({ lines }: { lines: { text: string; em?: boolean }[][] }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });

    const words = lines.flatMap((line, li) =>
        line.flatMap(seg => seg.text.split(' ').filter(Boolean).map(w => ({ w, em: seg.em, li })))
    );
    const n = words.length;

    return (
        <section className="fill-section" aria-label="Positioning">
            <div ref={ref} className="fill-text">
                {lines.map((_, li) => (
                    <p key={li} className="fill-line">
                        {words.map((x, i) =>
                            x.li !== li ? null : (
                                <span key={i} className={x.em ? 'fill-em' : undefined}>
                                    <Word progress={scrollYProgress} range={[i / n, (i + 1) / n]}>
                                        {x.w}
                                    </Word>{' '}
                                </span>
                            )
                        )}
                    </p>
                ))}
            </div>
        </section>
    );
}
