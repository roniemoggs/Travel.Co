import { useEffect, useRef, useLayoutEffect } from 'react';
import { useCanvasVideo } from '../hooks/useCanvasVideo';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCanvas() {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const textRef = useRef(null);

    // Frame count based on your files: 001 to 253
    const frameCount = 253;

    const { isLoaded, drawFrame, progress } = useCanvasVideo({
        canvasRef,
        frameCount,
        folder: '/frames',
    });

    useLayoutEffect(() => {
        if (!isLoaded) return;

        // Initial draw
        if (canvasRef.current) {
            try {
                drawFrame(0);
            } catch (e) {
                console.warn("Error drawing initial frame:", e);
            }
        }

        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=300%", // Pin for 3 screens worth of scroll
                    pin: true,
                    scrub: 0.5,
                    // markers: true, // Remove for production
                },
            });

            // Animate frame index
            let frameObj = { frame: 0 };

            tl.to(frameObj, {
                frame: frameCount - 1,
                snap: "frame",
                ease: "none",
                onUpdate: () => {
                    try {
                        if (canvasRef.current) {
                            drawFrame(Math.round(frameObj.frame));
                        }
                    } catch (e) {
                        // ignore frame error during unmount
                    }
                },
            }, 0);

            // Text Animations
            // Example: Fade in text at 20% scroll, fade out at 80%
            tl.fromTo(textRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" },
                0.1 // start at 10% of the timeline
            );

            tl.to(textRef.current,
                { opacity: 0, y: -50, duration: 0.1, ease: "power2.in" },
                0.8 // end at 80% of the timeline
            );

        }, containerRef);

        return () => {
            try {
                ctx.revert();
            } catch (e) {
                console.warn("GSAP Revert Error:", e);
            }
        };
    }, [isLoaded, drawFrame, frameCount]);

    if (!isLoaded) {
        return (
            <div className="h-screen w-full bg-[#0c0c0c] flex items-center justify-center text-travel-gold font-serif">
                <p className="animate-pulse tracking-widest uppercase">
                    Loading Experience... {Math.round(progress * 100)}%
                </p>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#0c0c0c]">
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full object-cover"
                style={{ filter: 'contrast(1.05) saturate(1.05)' }}
            />

            <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center">
                <div ref={textRef} className="opacity-0">
                    <h1 className="text-5xl md:text-8xl font-serif text-white mb-4 tracking-tighter">
                        EXPLORE <span className="text-travel-gold italic">PARADISE</span>
                    </h1>
                    <p className="font-mono text-sm md:text-base text-gray-300 tracking-[0.2em] uppercase">
                        Start your journey today
                    </p>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 mix-blend-difference text-white/50 text-xs font-mono animate-bounce">
                SCROLL TO EXPLORE
            </div>
        </div>
    );
}
