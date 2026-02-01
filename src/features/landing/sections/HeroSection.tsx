"use client"

import { Button } from "@/components/ui/button"
import OurMissionSection from "./OurMissionSection";
import RafluxMarquee from "@/features/landing/components/RafluxMarquee";
import ProductReel from "../components/ProductReel";
import ImageCanvas from "../components/ImageCanvas";

const HeroSection = () => {
    const selectedItemsId: number[][] = [
        [2, 3, 5, 7, 9],
        [1, 4, 6, 8, 10],
        [3, 5, 7, 9, 10],
        [1, 2, 4, 6, 9],
        [1, 3, 5, 8, 10]
    ]

    return (
        <section className="bg-foreground relative h-[400vh]">
            <div className="bg-background sticky top-[58px] h-screen">
                {/* Marquee */}
                <div className="border-placeholder -mt-px flex h-10.5 w-screen items-center justify-center border-y">
                    <RafluxMarquee />
                </div>

                <div className="grid h-full overflow-hidden lg:grid-cols-8">
                    <div className="max-lg:hidden" />
                    <div className="border-placeholder col-span-6 overflow-hidden lg:border-x">
                        <div className="grid lg:h-[250px] lg:grid-cols-3">
                            <div className="border-placeholder col-span-2 flex h-full items-center px-6 max-lg:border-b max-lg:py-6 lg:border-r">
                                <h1 className="text-orange-100 text-4xl font-semibold uppercase lg:max-w-[530px] lg:text-[48px]">
                                    Own NFTs, tokens, or RWA assets
                                </h1>
                            </div>
                            <div className="grid h-[250px] grid-rows-2">
                                <div className="border-placeholder relative border-b max-lg:w-screen">
                                    <div className="relative h-full w-full">
                                        <ImageCanvas />
                                    </div>
                                </div>

                                <div className="flex w-full items-center justify-center px-5">
                                    <Button size="lg" className="w-full uppercase font-semibold text-xs" onClick={() => { window.open('https://app.raflux.io', '_blank') }}>Buy Tickets Now</Button>
                                </div>
                            </div>
                        </div>

                        <div className="border-placeholder grid h-[225px] grid-cols-2 border-y lg:grid-cols-5">
                            {/* Products */}
                            {Array.from({ length: 5 }).map((_, index) => (
                                <div key={index} className={`${index !== 0 && index !== 4 && 'max-lg:hidden'}`}>
                                    <div className={`flex flex-col items-center gap-3 w-full border-placeholder ${index !== 4 && 'border-r'}`}>
                                        <div className="relative w-full">
                                            <ProductReel selectedId={selectedItemsId[index]} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid h-full grid-cols-5">
                            <div className="border-placeholder col-span-2 h-full border-r px-6 pt-[90px]">
                                <p className="text-secondary-foreground text-right text-sm font-medium uppercase">Try Your Luck Today</p>
                            </div>
                            <div className="col-span-3 overflow-hidden">
                                <div className="border-placeholder w-full border-b px-6 py-7 lg:px-14">
                                    <div>
                                        <p className="text-orange-100 ml-auto max-w-[500px] text-right text-2xl leading-[120%] font-medium uppercase lg:text-5xl">Starting As Low As $10!</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <OurMissionSection />
        </section>
    )
}

export default HeroSection
