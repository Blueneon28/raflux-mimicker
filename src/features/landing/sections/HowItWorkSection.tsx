"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import HowItWorksData from "@/assets/data/how-it-works.json"
import HowItWorkCard from "../components/HowItWorkCard"

gsap.registerPlugin(ScrollTrigger)

const HowItWorkSection = () => {
    const sectionRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const mm = gsap.matchMedia()

        mm.add("(min-width: 1024px)", () => {
            const cards = gsap.utils.toArray(".how-it-work-card") as HTMLElement[]
            const inners = gsap.utils.toArray(".how-it-work-card-inner") as HTMLElement[]

            if (cards.length === 0) return

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                }
            })

            gsap.set(cards, { transformOrigin: "50% 120%" })

            gsap.set(cards[0], { x: 190, y: 30, rotation: -14, zIndex: 10 })
            gsap.set(cards[1], { x: 0, y: -20, rotation: 0, zIndex: 20 })
            gsap.set(cards[2], { x: -190, y: 30, rotation: 14, zIndex: 30 })

            tl.to(cards[0], { x: 0, y: 0, rotation: 0, ease: "power2.inOut" }, "spread")
                .to(cards[1], { y: 0, ease: "power2.inOut" }, "spread")
                .to(cards[2], { x: 0, y: 0, rotation: 0, ease: "power2.inOut" }, "spread")
                .to(inners, {
                    rotateY: 180,
                    ease: "power2.inOut",
                    stagger: 0, // Parallel flip as requested
                }, "flip+=0.1")

            return () => {
                if (tl.scrollTrigger) tl.scrollTrigger.kill()
                tl.kill()
            }
        })

        return () => mm.revert()
    }, [])

    return (
        <section ref={sectionRef} className="lg:h-[250vh] w-full bg-background">
            <div className="flex max-lg:flex-col max-lg:relative gap-6 lg:gap-8 max-lg:p-6 w-full lg:sticky top-0 items-center justify-center lg:h-screen">
                <div className="absolute inset-0">
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full fill-placeholder/20 stroke-placeholder/20 mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
                    >
                        <defs>
                            <pattern
                                id="_r_42_"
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
                            fill="url(#_r_42_)"
                        />
                    </svg>
                </div>

                {HowItWorksData.map((item: any) => (
                    <HowItWorkCard key={item.id} id={item.id} tagline={item.tagline} title={item.title} description={item.description} />
                ))}

                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full">
                    {/* MARQUEE  */}
                    <div className="group flex gap-(--gap) overflow-hidden [--duration:40s] [--gap:1rem] flex-row p-0">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={i} className="flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row">
                                {Array.from({ length: 10 }).map((_, j) => (
                                    <div key={`${i}-${j}`} className="text-muted text-[80px] uppercase font-medium">RAFLUX</div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowItWorkSection