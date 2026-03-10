import { ReactLenis, useLenis } from '@studio-freight/react-lenis'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useMemo, useEffect } from 'react'
import HeroCanvas from './components/HeroCanvas'
import Header from './components/Header'
import Destinations from './routes/Destinations'
import Journal from './routes/Journal'
import Gallery from './routes/Gallery'
import About from './routes/About'
import Reserve from './routes/Reserve'

function ScrollToTop() {
    const { pathname } = useLocation();
    const lenis = useLenis();

    useEffect(() => {
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, lenis]);

    return null;
}

function App() {
    const lenisOptions = useMemo(() => ({
        duration: 2.5,
        smoothWheel: true,
        wheelMultiplier: 0.8,
    }), [])

    return (
        <ReactLenis root options={lenisOptions}>
            <Router>
                <ScrollToTop />
                <div className="w-full min-h-screen bg-[#0c0c0c] text-white">
                    <Header />

                    <main>
                        <Routes>
                            <Route path="/" element={<HeroCanvas />} />
                            <Route path="/destinations" element={<Destinations />} />
                            <Route path="/journal" element={<Journal />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/reserve" element={<Reserve />} />
                        </Routes>
                    </main>

                    {/* Placeholder for Footer */}
                    {/* <Footer /> */}
                </div>
            </Router>
        </ReactLenis>
    )
}

export default App
