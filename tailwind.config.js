/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['Space Mono', 'monospace'],
            },
            colors: {
                'brand-gold': '#d4af37',
                'travel-gold': '#D4AF37',
                'travel-white': '#FEFEFE',
            },
        },
    },
    plugins: [],
}
