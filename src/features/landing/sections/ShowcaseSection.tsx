'use client'

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import PixelArtArrowRight from "@/assets/icons/pixelarticons_arrow-right.svg"
import PixelArtChevronRight from "@/assets/icons/pixelarticons_chevron-right.svg"
import PixelArtChevronLeft from "@/assets/icons/pixelarticons_chevron-left.svg"
import TimeIcon from "@/assets/icons/icon-time.svg"
import RaffleIcon from "@/assets/icons/icon-raffle-foreground.svg"
import { nftDataDummy } from "@/assets/data/nft-data"
import CountdownNFT from "../components/CountdownNFT"
import { Button } from "@/components/ui/button"

const ShowcaseSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isMounted, setIsMounted] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const itemWidth = 380

    const getLimits = () => {
        const isDesktop = typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
        const maxIndex = isDesktop ? Math.max(0, nftDataDummy.length - 3) : nftDataDummy.length - 1
        return { isDesktop, maxIndex }
    }

    const nextSlide = () => {
        const { maxIndex } = getLimits()
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }

    const prevSlide = () => {
        const { maxIndex } = getLimits()
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
    }

    useEffect(() => {
        setIsMounted(true)
        const interval = setInterval(nextSlide, 3000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const handleResize = () => {
            const { maxIndex } = getLimits()
            setCurrentIndex((prev) => Math.min(prev, maxIndex))
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useGSAP(() => {
        if (!containerRef.current) return

        const { isDesktop } = getLimits()
        const translationValue = isDesktop ? itemWidth : (window.innerWidth - 48 + 24)

        gsap.to(containerRef.current, {
            x: -currentIndex * translationValue,
            duration: 0.8,
            ease: "power2.inOut"
        })
    }, [currentIndex])

    return (
        <section className="bg-foreground">
            <div className="border-base-2 grid border-y">
                <div className="relative grid gap-6 max-lg:px-6 lg:h-[580px] lg:grid-cols-8">
                    <div className="absolute inset-0 grid grid-cols-6 lg:grid-cols-8">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div key={index} className={`border-base-2 h-full border-r ${index !== 0 && index !== 3 ? "col-span-2 grid grid-cols-2 lg:col-span-3" : ""}`}>
                                {index !== 0 && index !== 3 && Array.from({ length: 2 }).map((_, subIndex) => (
                                    <div key={subIndex} className="border-base-2 h-full lg:border-r" />
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="h-full w-full max-lg:hidden" />
                    <div className="relative z-10 col-span-6 flex h-full w-full items-center justify-between py-14.5 max-lg:flex-col max-lg:gap-6">
                        <div className="flex w-full gap-6 max-lg:flex-col lg:gap-34">
                            <div className="border-placeholder bg-background-2 w-full space-y-11 border px-8 py-6 lg:-ml-5 lg:max-w-[462px]">
                                <div className="bg-primary/10 font-semibold text-lg uppercase text-primary flex items-center w-fit justify-center gap-2 px-4.5 py-1.4 text-nowrap">
                                    For Sellers
                                </div>
                                <h1 className="text-orange-100 text-4xl leading-[120%] font-semibold uppercase lg:text-[80px]">
                                    Don't Miss Out
                                </h1>
                            </div>
                            <p className="text-secondary-foreground text-right text-sm uppercase max-lg:hidden lg:max-w-[143px]">
                                // EVM Compatible (Base)
                            </p>
                        </div>
                        <div className="flex flex-col justify-between max-lg:w-full max-lg:gap-2 lg:h-full lg:items-end">
                            <button
                                className="group text-primary flex cursor-pointer items-center gap-4 text-2xl font-medium text-nowrap uppercase"
                                onClick={() => { window.open('https://app.raflux.io', '_blank') }}
                            >
                                <div className="overflow-hidden">
                                    <span>BROWSE RAFLUX</span>
                                </div>
                                <div className="border-placeholder bg-background-2 border p-2">
                                    <PixelArtArrowRight className="text-primary ml-auto" />
                                </div>
                            </button>
                            <p className="text-secondary-foreground mr-2 text-right text-sm uppercase max-lg:hidden lg:max-w-[101px]">// chainlink vrf</p>
                        </div>
                    </div>
                </div>

                <div className="border-base-2 relative grid overflow-x-hidden border-t max-lg:w-full max-lg:py-6 lg:h-[580px] lg:grid-cols-8">
                    <div className="absolute inset-0 grid grid-cols-6 lg:grid-cols-8">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div key={index} className={`border-base-2 h-full border-r ${index !== 0 && index !== 3 ? "col-span-2 grid grid-cols-2 lg:col-span-3" : ""}`}>
                                {index !== 0 && index !== 3 && <div className="border-base-2 h-full lg:border-r" />}
                            </div>
                        ))}
                    </div>

                    <div />

                    <div className="relative z-10 col-span-7 flex w-full gap-6 max-lg:flex-col max-lg:justify-center lg:items-center">
                        <div className="z-10 flex items-center -space-x-px max-lg:px-6 lg:-translate-x-[calc(50%+0.5px)]">
                            <button
                                onClick={prevSlide}
                                className="bg-background hover:border-primary hover:text-primary group border-base-2 flex h-[150px] w-[60px] cursor-pointer items-center justify-center border-x border-y transition-all duration-300 hover:z-10 disabled:cursor-not-allowed disabled:opacity-50">
                                <PixelArtChevronLeft />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="bg-background hover:border-primary hover:text-primary group border-base-2 flex h-[150px] w-[60px] cursor-pointer items-center justify-center border-x border-y transition-all duration-300 hover:z-10 disabled:cursor-not-allowed disabled:opacity-50">
                                <PixelArtChevronRight />
                            </button>
                        </div>

                        <div className="border-base-2 relative w-full overflow-hidden border-l">
                            <div ref={containerRef} className="flex h-[580px] max-lg:gap-6 max-lg:px-6">
                                {/* Products */}
                                {nftDataDummy.map((item, index) => (
                                    <div key={index} className="border-base-2 flex h-[580px] w-[calc(100vw-48px)] flex-col border border-t-0 border-l-0 lg:w-[380px] lg:min-w-[380px]">
                                        <div className="bg-background-2 border-base-2 flex w-full flex-col items-end gap-2.5 border-b px-7 py-4">
                                            {/* Countdown */}
                                            <CountdownNFT endDate={item.saleEnd} />
                                            {/* Progress */}
                                            <div className="bg-orange-950 relative h-[6px] w-full rounded-full">
                                                <div
                                                    className="absolute inset-0 h-full rounded-full"
                                                    style={item.sold > 0 ? { boxShadow: `rgb(255, 115, 0) 0px 0px 4px 2px`, width: `${(item.sold / item.quota) * 100}%`, background: 'rgb(255, 214, 181)' } : undefined}
                                                />
                                            </div>
                                        </div>

                                        <div className="bg-background-2 flex h-full flex-col justify-between px-7 py-5">
                                            <div className="space-y-4">
                                                <Image src={item.image} alt={item.name} loading="lazy" width={500} height={500} className="aspect-square h-[300px] lg:h-[321px] w-full lg:w-[321px] object-cover" />
                                                <div className="space-y-2">
                                                    <h2 className="font-geist text-xl font-medium">{item.name}</h2>
                                                    <div className="font-geist text-secondary flex items-center gap-2 text-sm">
                                                        <TimeIcon className="w-4 h-4" />
                                                        <p>Sale Ended</p>
                                                        <p className="text-geist text-white text-xs font-semibold">
                                                            {isMounted ? new Date(item.saleEnd).toLocaleDateString('en-US', {
                                                                month: 'long',
                                                                day: 'numeric',
                                                                year: 'numeric',
                                                            }) : '...'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button
                                                onClick={() => { window.open('https://app.raflux.io', '_blank') }}
                                                size="lg"
                                                className="flex h-12 w-full items-center justify-between gap-2 px-4">
                                                Start Raffling Now
                                                <div className="text-orange-300 flex items-center justify-center gap-1 text-sm">
                                                    {item.rafflePrice}
                                                    <RaffleIcon className="mt-0.5" />
                                                </div>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid h-[200px] grid-cols-8 max-lg:hidden">
                <div className="border-base-2 col-span-3 border-r" />

                <div className="border-base-2 relative col-span-4 flex items-center justify-center border-r">
                    <div className="bg-foreground absolute top-full h-12 w-[550px] [clip-path:polygon(0%_0px,100%_0px,90%_100%,10%_100%)]" />
                </div>
            </div>
        </section>
    )
}

export default ShowcaseSection