'use client'

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ImgDecoration1 from "@/assets/images/img-decoration-1.svg"
import ImgDecoration2 from "@/assets/images/img-decoration-2.svg"

gsap.registerPlugin(ScrollTrigger);

const OurMissionSection = () => {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!container.current) return;

        const mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 1024px)",
            isMobile: "(max-width: 1023px)"
        }, (context) => {
            const { isDesktop } = context.conditions as any;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                }
            });

            tl.from("#span-empower", {
                x: isDesktop ? 0 : -715,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-communities", {
                x: -630,
                duration: 1,
                ease: "none",
            }, 0);

            tl.from("#span-a", {
                x: isDesktop ? 930 : 530,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-fair", {
                x: isDesktop ? 465 : 465,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-chance", {
                x: isDesktop ? 0 : 565,
                duration: 1,
                ease: "none",
            }, 0);


            tl.from("#span-to", {
                x: isDesktop ? 0 : -460,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-win", {
                x: isDesktop ? -275 : -440,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-own", {
                x: isDesktop ? -560 : -430,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-and", {
                x: isDesktop ? -850 : -400,
                duration: 1,
                ease: "none",
            }, 0);

            tl.from("#span-grow", {
                x: 890,
                duration: 1,
                ease: "none",
            }, 0);
            tl.from("#span-together", {
                x: isDesktop ? 0 : 690,
                duration: 1,
                ease: "none",
            }, 0);
        }, container);

    }, { scope: container });

    return (
        <div ref={container} className="bg-foreground relative z-10 h-[300vh]">
            <div className="bg-foreground absolute bottom-full left-25 h-12 w-[550px] rotate-180 [clip-path:polygon(0px_0%,100%_0px,90%_100%,10%_100%)]" />
            <div className="h-[80px] w-full" />
            <div className="sticky top-[58px] flex h-[calc(100vh-60px)] flex-col">
                <div className="border-placeholder grid h-[80px] w-full border-t lg:grid-cols-8">
                    <div className="max-lg:hidden" />
                    <div className="border-placeholder col-span-6 flex items-center justify-between gap-4 px-6 lg:border-x">
                        <span className="bg-primary/10 font-semibold text-lg uppercase text-primary flex items-center w-fit justify-center gap-2 px-4.5 py-1.4 text-nowrap">Our Mission</span>
                        <span className="bg-primary/10 font-semibold text-lg uppercase text-primary flex items-center w-fit justify-center gap-2 px-4.5 py-1.4 text-nowrap max-lg:hidden">Our Mission</span>
                    </div>
                </div>

                <div className="border-placeholder bg-background relative flex h-full w-full flex-col items-center justify-center overflow-hidden border-t px-6 lg:px-12">
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full fill-placeholder/20 stroke-placeholder/20 mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
                    >
                        <defs>
                            <pattern
                                id="_r_17_"
                                width={40}
                                height={40}
                                patternUnits="userSpaceOnUse"
                                x={-1}
                                y={-1}
                            >
                                <path
                                    d="M.5 40V.5H40"
                                    fill="none"
                                    strokeDasharray="0"
                                />
                            </pattern>
                        </defs>

                        <rect
                            width="100%"
                            height="100%"
                            strokeWidth={0}
                            fill="url(#_r_17_)"
                        />
                    </svg>

                    <Image src={ImgDecoration1} alt="img-decoration-1" loading="lazy" width={300} height={300} className="object-contain absolute top-0 right-0 h-auto w-[200px]" />
                    <Image src={ImgDecoration2} alt="img-decoration-2" loading="lazy" width={300} height={300} className="object-contain absolute bottom-0 left-0 h-auto w-[250px]" />

                    <div className="w-full max-w-[1440px]">
                        <div className="relative z-10 flex w-full justify-between text-[32px] font-semibold text-orange-100 uppercase lg:text-[72px]">
                            <span id="span-empower">Empower</span>
                            <span id="span-communities">communities</span>
                        </div>

                        <div className="relative z-10 flex w-full justify-between text-[32px] font-semibold text-orange-100 uppercase lg:text-[72px]">
                            <span id="span-a">a</span>
                            <span id="span-fair">fair</span>
                            <span id="span-chance">chance</span>
                        </div>

                        <div className="relative z-10 flex w-full justify-between text-[32px] font-semibold text-orange-100 uppercase lg:text-[72px]">
                            <span id="span-to">to</span>
                            <span id="span-win">win,</span>
                            <span id="span-own">own,</span>
                            <span id="span-and">and</span>
                        </div>

                        <div className="relative z-10 flex w-full justify-between text-[32px] font-semibold text-orange-100 uppercase lg:text-[72px]">
                            <span id="span-grow">grow</span>
                            <span id="span-together">together</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default OurMissionSection