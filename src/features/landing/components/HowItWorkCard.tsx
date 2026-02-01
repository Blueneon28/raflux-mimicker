'use client'

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import Image from "next/image"
import PixelArtArrowRight from "@/assets/icons/pixelarticons_arrow-right.svg"
import ImgCard1 from "@/assets/images/img-card-1.svg"
import ImgCard2 from "@/assets/images/img-card-2.svg"
import ImgCard3 from "@/assets/images/img-card-3.svg"
import VectorFrontfaceCard from "@/assets/vector/vector-frontface-card.svg"

type HowItWorkCardProps = {
    id: number,
    tagline: string,
    title: string,
    description: string,
}

const HowItWorkCard = ({ id, tagline, title, description }: HowItWorkCardProps) => {

    const imgCardData = [
        ImgCard1, ImgCard2, ImgCard3
    ]

    const innerRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const mm = gsap.matchMedia()

        mm.add({
            isMobile: "(max-width: 1023px)"
        }, (context) => {
            if (!innerRef.current) return
            gsap.set(innerRef.current, {
                rotateY: 180
            })
        }, innerRef)

        return () => mm.revert()
    }, [])

    return (
        <div className="how-it-work-card relative w-full lg:w-[379px] h-[510px] perspective-1000 z-10">
            <div ref={innerRef} className="how-it-work-card-inner relative w-full h-full preserve-3d">
                <div className="absolute inset-0 w-full h-full backface-hidden">
                    <VectorFrontfaceCard className="absolute inset-0 h-full w-full pointer-events-none" />

                    <div className="absolute top-0 left-0 pl-8 pr-3.5 pt-6 w-full">
                        <div className="w-full flex items-center justify-between">
                            <div className="size-2.5 border-l border-t border-orange-800" />
                            <div className="size-2.5 border-r border-t border-orange-800" />
                        </div>
                        <p className="text-sm uppercase ml-2 text-primary">{tagline}
                        </p>
                    </div>
                    <div className="absolute right-0 w-[297px] h-full flex items-center justify-center">
                        <Image
                            src={imgCardData[id - 1]}
                            alt={tagline}
                            loading="lazy"
                            width={500}
                            height={500}
                            className="w-full h-fit object-contain"
                        />
                    </div>
                    <div className="absolute bottom-0 left-0 space-y-6 px-3.5 pb-3.5 w-full">
                        <div className="w-[150px] h-[150px] -rotate-90">
                            <p className="text-sm uppercase text-primary text-right">{tagline}</p>
                        </div>
                        <div className="w-full flex items-center justify-between">
                            <div className="size-2.5 border-l border-b border-orange-800" />
                            <div className="size-2.5 border-r border-b border-orange-800" />
                        </div>
                    </div>
                </div>
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                    <svg
                        viewBox="0 0 379 510"
                        className="absolute inset-0 h-full w-full scale-x-[-1]"
                        preserveAspectRatio="none"
                    >
                        <mask
                            id="path-1-inside-1_1473_17973"
                            fill="#201F1F"
                        >
                            <path
                                d="M16 267L5.2267e-06 289.294L-1.4068e-05 510L379 510L379 16L345.697 -2.91142e-06L16 -3.17345e-05L16 267Z"
                                vectorEffect="non-scaling-stroke"
                            />
                        </mask>

                        <path
                            d="M16 267L5.2267e-06 289.294L-1.4068e-05 510L379 510L379 16L345.697 -2.91142e-06L16 -3.17345e-05L16 267Z"
                            fill="#201F1F"
                            vectorEffect="non-scaling-stroke"
                        />

                        <path
                            d="M16 267L17 267L17 267.322L16.8124 267.583L16 267ZM5.2267e-06 289.294L-0.999995 289.294L-0.999995 288.972L-0.81242 288.711L5.2267e-06 289.294ZM-1.4068e-05 510L-1.41555e-05 511L-1.00001 511L-1.00001 510L-1.4068e-05 510ZM379 510L380 510L380 511L379 511L379 510ZM379 16L379.433 15.0986L380 15.371L380 16L379 16ZM345.697 -2.91142e-06L345.697 -1L345.925 -1L346.13 -0.901371L345.697 -2.91142e-06ZM16 -3.17345e-05L15 -3.18219e-05L15 -1.00003L16 -1.00003L16 -3.17345e-05ZM16 267L16.8124 267.583L0.812431 289.877L5.2267e-06 289.294L-0.81242 288.711L15.1876 266.417L16 267ZM5.2267e-06 289.294L1.00001 289.294L0.999986 510L-1.4068e-05 510L-1.00001 510L-0.999995 289.294L5.2267e-06 289.294ZM-1.4068e-05 510L-1.39806e-05 509L379 509L379 510L379 511L-1.41555e-05 511L-1.4068e-05 510ZM379 510L378 510L378 16L379 16L380 16L380 510L379 510ZM379 16L378.567 16.9014L345.264 0.901365L345.697 -2.91142e-06L346.13 -0.901371L379.433 15.0986L379 16ZM345.697 -2.91142e-06L345.697 0.999997L16 0.999968L16 -3.17345e-05L16 -1.00003L345.697 -1L345.697 -2.91142e-06ZM16 -3.17345e-05L17 -3.1647e-05L17 267L16 267L15 267L15 -3.18219e-05L16 -3.17345e-05Z"
                            fill="#484848"
                            mask="url(#path-1-inside-1_1473_17973)"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>
                    <div className="flex z-10 relative h-full flex-col justify-between pb-8 pl-7 pt-2 pr-7">
                        <div>
                            <PixelArtArrowRight className="size-8 text-primary ml-auto" />
                            <h2 className="text-5xl text-primary max-w-[258px] uppercase">{title}</h2>
                        </div>
                        <p className="text-xs max-w-[185px] text-muted-2 ml-auto">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HowItWorkCard