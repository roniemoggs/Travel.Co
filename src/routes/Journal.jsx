import React, { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
    {
        id: 1,
        date: "OCT 24, 2023",
        title: "The Hidden Gems of the Amalfi Coast",
        excerpt: "Beyond the crowded beaches of Positano lies a world of quiet coves, ancient lemon groves, and family-run trattorias waiting to be discovered.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000",
        category: "Europe"
    },
    {
        id: 2,
        date: "SEP 15, 2023",
        title: "A Culinary Journey Through Tokyo",
        excerpt: "From Michelin-starred sushi counters to smoky yakitori alleys, we explore the depth and precision of Japan's food capital.",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1000",
        category: "Food & Drink"
    },
    {
        id: 3,
        date: "AUG 02, 2023",
        title: "Safari Etiquette: A First-Timer's Guide",
        excerpt: "Everything you need to know before your first game drive in the Serengeti, from packing tips to wildlife observation rules.",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1000",
        category: "Adventure"
    },
    {
        id: 4,
        date: "JUL 10, 2023",
        title: "Sustainable Luxury in Costa Rica",
        excerpt: "How top-tier eco-lodges are proving that comfort and conservation can go hand in hand in the rainforest.",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000",
        category: "Eco-Travel"
    },
    {
        id: 5,
        date: "JUN 28, 2023",
        title: "The Art of Slow Travel in Provence",
        excerpt: "Why rushing through the south of France is a mistake, and how to embrace the rhythm of the vineyards and lavender fields.",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&q=80&w=1000",
        category: "Lifestyle"
    }
];

export default function Journal() {
    const containerRef = useRef(null);
    const postsRef = useRef([]);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Simple fade in for the list
            gsap.from(postsRef.current, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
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
            <div className="max-w-4xl mx-auto">
                <div className="mb-20 text-center border-b border-white/10 pb-12">
                    <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-4">The Journal</h1>
                    <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">Stories from around the globe</p>
                </div>

                <div className="space-y-16">
                    {posts.map((post, index) => (
                        <article
                            key={post.id}
                            ref={el => postsRef.current[index] = el}
                            className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                        >
                            {/* Image */}
                            <div className="md:col-span-5 order-2 md:order-1 overflow-hidden">
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="md:col-span-7 order-1 md:order-2 flex flex-col justify-center">
                                <div className="flex items-center space-x-4 text-xs font-mono tracking-widest text-travel-gold mb-3">
                                    <span>{post.date}</span>
                                    <span className="w-8 h-[1px] bg-white/20"></span>
                                    <span>{post.category}</span>
                                </div>

                                <h2 className="text-2xl md:text-4xl font-serif mb-4 leading-tight group-hover:text-travel-gold transition-colors duration-300">
                                    <Link to="#">{post.title}</Link>
                                </h2>

                                <p className="text-gray-400 font-sans leading-relaxed mb-6">
                                    {post.excerpt}
                                </p>

                                <Link to="#" className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-white group-hover:text-travel-gold transition-colors duration-300">
                                    Read Story
                                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Pagination / Load More */}
                <div className="mt-20 text-center">
                    <button className="px-8 py-3 border border-white/20 text-xs font-mono tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">
                        Load More Stories
                    </button>
                </div>

            </div>
        </div>
    );
}
