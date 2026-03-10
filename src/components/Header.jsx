import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex items-center justify-between mix-blend-difference text-white">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">
                TRAVEL CO.
            </Link>

            <nav className="hidden md:flex items-center gap-8 glass-panel px-8 py-3 rounded-full">
                {['Destinations', 'Journal', 'Gallery', 'About'].map((item) => (
                    <Link
                        key={item}
                        to={`/${item.toLowerCase()}`}
                        className="text-sm font-medium hover:text-travel-gold transition-colors duration-300"
                    >
                        {item}
                    </Link>
                ))}
            </nav>

            <Link to="/reserve" className="bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-travel-gold hover:text-white transition-all duration-300">
                RESERVE
            </Link>
        </header>
    );
}
