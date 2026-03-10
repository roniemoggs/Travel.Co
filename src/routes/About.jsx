import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function About() {
    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(imageRef.current, {
                x: -50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            });

            gsap.from(contentRef.current, {
                x: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="min-h-screen bg-[#0c0c0c] text-white flex items-center justify-center pt-24 pb-12 px-6 md:px-12">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">

                {/* Profile Image */}
                <div ref={imageRef} className="relative order-2 md:order-1">
                    <div className="aspect-[3/4] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000"
                            alt="Founder Profile"
                            className="w-full h-full object-cover filter grayscale contrast-125"
                        />
                    </div>
                    {/* Decor */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-travel-gold/30 z-[-1]" />
                    <div className="absolute -top-6 -left-6 w-32 h-32 border border-white/10 z-[-1]" />
                </div>

                {/* Content */}
                <div ref={contentRef} className="order-1 md:order-2 space-y-8">
                    <h1 className="text-5xl md:text-7xl font-serif leading-tight">
                        Curating <br />
                        <span className="text-travel-gold italic">Memories</span>
                    </h1>

                    <div className="space-y-6 text-gray-400 font-sans leading-relaxed text-lg">
                        <p>
                            Travel Co. was born from a simple belief: that travel should not just be about seeing the world, but about feeling it in its most authentic form.
                        </p>
                        <p>
                            With over a decade of experience exploring the most remote corners of the globe, we craft bespoke itineraries for the discerning traveler. From the icy peaks of Patagonia to the sultry rhythms of Havana, our mission is to guide you to the extraordinary.
                        </p>
                    </div>

                    <div className="pt-8 border-t border-white/10">
                        <p className="font-serif text-2xl italic mb-2">Julian V.</p>
                        <p className="text-xs font-mono uppercase tracking-widest text-gray-500">Founder & Curator</p>
                    </div>

                    <button className="px-8 py-4 bg-white text-black font-mono text-xs uppercase tracking-widest hover:bg-travel-gold hover:text-white transition-colors duration-300">
                        Contact Us
                    </button>
                </div>

            </div>
        </div>
    );
}
