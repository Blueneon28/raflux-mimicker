import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import HeroProducts from './HeroProducts';

interface ProductReelProps {
    selectedId: number[];
}

const ProductReel = ({ selectedId }: ProductReelProps) => {
    const reelRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const spin = () => {
        if (!reelRef.current || isSpinning) return;

        const totalSets = 30;
        const itemsPerSet = selectedId.length;
        const itemHeight = 223;

        const randomSet = Math.floor(Math.random() * (totalSets - 5)) + 5;
        const randomIndexInSet = Math.floor(Math.random() * itemsPerSet);
        const targetIndex = (randomSet * itemsPerSet) + randomIndexInSet;
        const targetY = -(targetIndex * itemHeight);

        gsap.to(reelRef.current, {
            y: targetY,
            duration: 3 + Math.random() * 2,
            ease: "expo.out",
            overwrite: true,
            onStart: () => setIsSpinning(true),
            onComplete: () => setIsSpinning(false)
        });
    };

    const handleMouseEnter = () => {
        if (!isMobile) spin();
    };

    const handleClick = () => {
        if (isMobile) spin();
    };

    return (
        <div
            ref={containerRef}
            className="relative overflow-hidden w-full h-[223px]"
            onMouseEnter={handleMouseEnter}
            onClick={handleClick}
        >
            <div ref={reelRef} className="flex flex-col items-center">
                {Array.from({ length: 30 }).map((_, index) => (
                    <HeroProducts key={index} selectedId={selectedId} index={index} />
                ))}
            </div>
        </div>
    );
};

export default ProductReel;
