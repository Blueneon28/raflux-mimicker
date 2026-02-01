'use client'

import { useLandingContext } from "../contexts"
import { Button } from "@/components/ui/button"
import IconDot from "@/assets/icons/icon-dot.svg"
import IconDiscord from "@/assets/icons/icon-discord.svg"
import IconTwitter from "@/assets/icons/icon-twitter.svg"
import IconQuestion from "@/assets/icons/icon-question.svg"
import VectorFooter from "@/assets/vector/vector-footer.svg"
import RafluxMarquee from "@/features/landing/components/RafluxMarquee"
import ImageCanvas from "../components/ImageCanvas"

const FooterSection = () => {
    const { setShowHelpSupportModal } = useLandingContext()

    return (
        <footer className='bg-background w-full'>
            <div className="border-b-placeholder grid border-b lg:h-[calc(100vh-42px)] lg:grid-cols-8 2xl:h-[75vh]">
                <div className="border-placeholder border-r" />

                <div className="border-placeholder col-span-6 flex flex-col justify-end border-r">
                    <div className="relative flex flex-col justify-end px-6 py-10.5 max-lg:gap-6 lg:pl-15 2xl:w-fit">
                        <h1 className="text-orange-100 text-4xl font-semibold uppercase lg:text-[64px]">
                            Decentralized raffles for digital asset
                        </h1>
                        <div className="-top-12 -bottom-15 flex h-12 items-center lg:absolute lg:right-0 lg:justify-center">
                            <div className="relative max-lg:hidden">
                                <div className="border-primary absolute -bottom-12 -left-6 flex size-13 items-center justify-center rounded-full border border-dashed">
                                    <div className="border-primary flex size-9 items-center justify-center rounded-full border">
                                        <div className="bg-primary size-4 rounded-full"></div>
                                    </div>
                                </div>


                                <VectorFooter className="h-12 translate-y-1/2 lg:w-[160px] 2xl:w-[224px] text-primary" />
                            </div>
                            <Button
                                size="lg"
                                className="h-12 w-[262px] text-sm"
                                onClick={() => { window.open('https://app.raflux.io', '_blank') }}>Get Started</Button>
                        </div>
                    </div>

                    <div className="border-placeholder grid border-y lg:h-20 lg:grid-cols-3">
                        <div className="flex flex-col items-start justify-center gap-1.5 px-6 max-lg:py-4 uppercase">
                            <p className="text-primary text-sm">RAFLUX @{new Date().getFullYear()}. COPYRIGHT</p>
                            <p className="text-secondary-foreground text-[10px]">ALL RIGHT RESERVED</p>
                        </div>
                        <div className="border-placeholder flex items-start px-6 max-lg:border-y max-lg:py-4 lg:items-center lg:justify-center lg:border-x">
                            <p className="max-w-[225px] text-xs font-medium uppercase lg:text-center text-white">// Stop waiting months on traditional marketplaces</p>
                        </div>
                        <div className="flex flex-col items-start justify-center px-6 max-lg:py-4 lg:items-end">
                            <span className="text-sm text-secondary-foreground uppercase">contact</span>
                            <button className="text-secondary-foreground hover:text-white cursor-pointer text-[10px] uppercase transition-all duration-300">hi@raflux.id</button>
                        </div>
                    </div>

                    <div className="relative h-52.5 w-full 2xl:h-100">
                        <ImageCanvas />
                    </div>
                </div>

                <div />
            </div>

            <div className="flex h-10.5 w-screen items-center justify-center">
                {/* Marquee */}
                <RafluxMarquee />

            </div>

            <div className="bg-background border-t-placeholder flex w-full items-center justify-between gap-1 rounded-t-xl border-t py-2 text-xs text-white max-lg:flex-col lg:h-[32px] lg:px-6">
                <div className="text-primary flex items-center space-x-4">
                    <div className="flex items-center gap-1 space-x-1">
                        <IconDot />
                        <span>Client Network</span>
                    </div>
                    <div className="flex items-center gap-1 space-x-1">
                        <IconDot />
                        <span>Websocket Connection</span>
                    </div>
                </div>

                <div className="text-secondary-foreground flex items-center space-x-4 text-xs leading-[120%]">
                    <button onClick={() => { window.open('https://discord.com/invite/raflux', '_blank') }}>
                        <IconDiscord />
                    </button>
                    <button onClick={() => { window.open('https://x.com/Raflux_io', '_blank') }}>
                        <IconTwitter />
                    </button>
                    <span className="hidden cursor-pointer transition-all duration-300 hover:text-white lg:flex">
                        Terms of Service
                    </span>
                    <button
                        onClick={() => setShowHelpSupportModal(true)}
                        className="flex cursor-pointer items-center gap-[8px] transition-all duration-300 hover:text-white">
                        <IconQuestion />
                        <span className="hidden lg:flex">Help and Support</span>
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default FooterSection