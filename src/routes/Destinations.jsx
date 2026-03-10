import React, { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const destinations = [
    {
        id: 1,
        title: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000",
        description: "Tropical paradise with lush jungles and vibrant culture."
    },
    {
        id: 2,
        title: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1000",
        description: "Iconic white buildings overlooking the crystal clear Aegean Sea."
    },
    {
        id: 3,
        title: "Kyoto, Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1000",
        description: "Ancient temples, traditional tea houses, and sublime gardens."
    },
    {
        id: 4,
        title: "Patagonia, Chile",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000",
        description: "Breathtaking landscapes for the adventurous soul."
    },
    {
        id: 5,
        title: "Maldives",
        image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=1000",
        description: "Unrivaled luxury in overwater bungalows."
    },
    {
        id: 6,
        title: "Swiss Alps",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=1000",
        description: "Majestic peaks and cozy chalets for the ultimate winter escape."
    }
];

export default function Destinations() {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Title Animation
            gsap.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.2
            });

            // Cards Animation (Staggered)
            gsap.from(cardsRef.current, {
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.5,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%"
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="min-h-screen bg-[#0c0c0c] text-white pt-32 pb-20 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-20 text-center">
                    <p className="text-travel-gold uppercase tracking-[0.2em] mb-4 text-sm font-mono">Curated Selection</p>
                    <h1 ref={titleRef} className="text-5xl md:text-7xl font-serif tracking-tight">
                        Exclusive <span className="italic text-gray-500">Destinations</span>
                    </h1>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {destinations.map((dest, index) => (
                        <div
                            key={dest.id}
                            ref={el => cardsRef.current[index] = el}
                            className="group relative cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="aspect-[3/4] overflow-hidden mb-6 relative z-0">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                <img
                                    src={dest.image}
                                    alt={dest.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                            </div>

                            {/* Content */}
                            <div className="space-y-3">
                                <h3 className="text-2xl font-serif group-hover:text-travel-gold transition-colors duration-300">
                                    {dest.title}
                                </h3>
                                <p className="text-gray-400 font-sans text-sm leading-relaxed mb-4 line-clamp-2">
                                    {dest.description}
                                </p>

                                <Link to="#" className="inline-block text-xs font-mono uppercase tracking-widest text-white border-b border-white/30 pb-1 group-hover:border-travel-gold group-hover:text-travel-gold transition-all duration-300">
                                    Explore More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
