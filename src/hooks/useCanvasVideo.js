import { useEffect, useRef, useState, useCallback } from 'react';

export function useCanvasVideo({
    canvasRef,
    frameCount,
    folder = '/frames',
    namePrefix = 'ezgif-frame-',
    extension = 'jpg',
}) {
    const imagesRef = useRef([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const loadImages = async () => {
            const promises = [];

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const src = `${folder}/${namePrefix}${i.toString().padStart(3, '0')}.${extension}`;

                const promise = new Promise((resolve, reject) => {
                    img.onload = () => {
                        if (isMounted) {
                            setImagesLoaded(prev => prev + 1);
                            resolve(img);
                        }
                    };
                    img.onerror = () => {
                        console.error(`Failed to load image: ${src}`);
                        // Resolve anyway to avoid breaking Promise.all, but maybe handle missing frame logic
                        resolve(null);
                    };
                    img.src = src;
                });
                promises.push(promise);
            }

            const loadedImages = await Promise.all(promises);
            if (isMounted) {
                imagesRef.current = loadedImages;
                setIsLoaded(true);
            }
        };

        loadImages();

        return () => {
            isMounted = false;
        };
    }, [frameCount, folder, namePrefix, extension]);

    const drawFrame = useCallback((frameIndex) => {
        const canvas = canvasRef.current;
        const image = imagesRef.current[frameIndex];

        if (!canvas || !image) return;

        const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no transparency if possible

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;

        // Check if canvas size needs update to match window/container
        // For this hero, we want it to cover. 
        // Usually resizing is handled outside, but we can ensure resolution here.

        if (canvas.width !== window.innerWidth * dpr || canvas.height !== window.innerHeight * dpr) {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        // Draw image cover logic
        const imgRatio = image.width / image.height;
        const canvasRatio = canvas.width / canvas.height;

        let renderWidth, renderHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            renderWidth = canvas.width / dpr;
            renderHeight = renderWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height / dpr - renderHeight) / 2;
        } else {
            renderHeight = canvas.height / dpr;
            renderWidth = renderHeight * imgRatio;
            offsetY = 0;
            offsetX = (canvas.width / dpr - renderWidth) / 2;
        }

        // Clear and draw
        // ctx.clearRect(0, 0, canvas.width, canvas.height); // Not needed if we draw over everything
        ctx.drawImage(image, offsetX, offsetY, renderWidth, renderHeight);

        // Apply filters if needed (but CSS filter is better for performance)
    }, [canvasRef]);

    return {
        isLoaded,
        progress: imagesLoaded / frameCount,
        drawFrame,
        images: imagesRef.current
    };
}
