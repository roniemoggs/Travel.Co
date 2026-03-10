import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function Reserve() {
    const containerRef = useRef(null);
    const formRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(containerRef.current.querySelector('h1'), {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.2
            });

            gsap.from(containerRef.current.querySelectorAll('.form-group'), {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.4
            });

            gsap.from(containerRef.current.querySelector('button[type="submit"]'), {
                y: 20,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                delay: 0.8
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your inquiry. A travel specialist will contact you shortly.");
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-[#0c0c0c] text-white pt-40 pb-20 px-6 md:px-12 flex flex-col items-center">
            <div className="max-w-3xl w-full mx-auto">
                <div className="mb-16 text-center">
                    <p className="text-travel-gold uppercase tracking-[0.2em] mb-4 text-sm font-mono">Plan Your Journey</p>
                    <h1 className="text-4xl md:text-6xl font-serif tracking-tight">
                        Make a <span className="italic text-gray-500">Reservation</span>
                    </h1>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 glass-panel p-8 md:p-12 rounded-3xl border border-white/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="form-group flex flex-col space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-400 font-mono">First Name</label>
                            <input required type="text" className="bg-transparent border-b border-white/20 pb-2 outline-none focus:border-travel-gold transition-colors text-lg font-serif" placeholder="John" />
                        </div>
                        <div className="form-group flex flex-col space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-400 font-mono">Last Name</label>
                            <input required type="text" className="bg-transparent border-b border-white/20 pb-2 outline-none focus:border-travel-gold transition-colors text-lg font-serif" placeholder="Doe" />
                        </div>
                    </div>

                    <div className="form-group flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-400 font-mono">Email Address</label>
                        <input required type="email" className="bg-transparent border-b border-white/20 pb-2 outline-none focus:border-travel-gold transition-colors text-lg font-serif" placeholder="john@example.com" />
                    </div>

                    <div className="form-group flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-400 font-mono">Destination of Interest</label>
                        <select className="bg-[#0c0c0c] border-b border-white/20 pb-2 outline-none focus:border-travel-gold transition-colors text-lg font-serif text-white hover:cursor-pointer">
                            <option value="">Select a Destination</option>
                            <option value="bali">Bali, Indonesia</option>
                            <option value="santorini">Santorini, Greece</option>
                            <option value="kyoto">Kyoto, Japan</option>
                            <option value="patagonia">Patagonia, Chile</option>
                            <option value="maldives">Maldives</option>
                            <option value="swiss">Swiss Alps</option>
                            <option value="other">Other / Not Sure Yet</option>
                        </select>
                    </div>

                    <div className="form-group flex flex-col space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-400 font-mono">Expected Travel Dates or Additional Details</label>
                        <textarea rows="3" className="bg-transparent border-b border-white/20 pb-2 outline-none focus:border-travel-gold transition-colors text-lg font-serif resize-none" placeholder="Tell us about your dream trip..."></textarea>
                    </div>

                    <div className="pt-6 flex justify-center">
                        <button type="submit" className="bg-white text-black px-12 py-4 rounded-full text-sm font-semibold hover:bg-travel-gold hover:text-white transition-all duration-300 tracking-widest uppercase">
                            Submit Inquiry
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
