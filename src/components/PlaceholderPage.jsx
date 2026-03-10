import React from 'react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center pt-20">
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 animate-fade-in">
                {title}
            </h1>
            <p className="font-mono text-gray-400 tracking-widest uppercase text-sm">
                Coming Soon
            </p>
        </div>
    );
};

export default PlaceholderPage;
