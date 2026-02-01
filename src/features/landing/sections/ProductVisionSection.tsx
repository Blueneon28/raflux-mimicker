import { nftDataDummy } from "@/assets/data/nft-data"
import MarqueeNFT from "../components/MarqueeNFT"

const ProductVisionSection = ({ ref }: { ref?: React.RefObject<HTMLDivElement | null> }) => {
    return (
        <section ref={ref} className="relative border-t border-base-2 bg-foreground">
            <div className="grid grid-cols-6 absolute inset-0">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className={`h-full border-r border-base-2 ${index !== 0 && index !== 3 ? 'col-span-2' : ''}`} />
                ))}
            </div>

            <div className="relative z-10 flex flex-col h-full w-full lg:justify-end py-10">
                <div className="lg:grid-cols-6 grid lg:h-[436px]">
                    <div className="max-lg:hidden" />
                    <div className="col-span-4 relative p-6 flex max-lg:flex-col gap-3 lg:items-center h-full">
                        <p className="text-sm max-lg:order-1 lg:absolute top-6 right-6 uppercase lg:max-w-[200px] lg:text-right lg:mr-2 text-secondary-foreground">Let's to be the next generation of NFT Raffles</p>

                        <div className="space-y-3 lg:-translate-x-1/2">
                            <div className="p-px bg-placeholder w-fit [clip-path:polygon(100%_0px,100%_70%,90%_100%,0px_100%,0px_30%,10%_0px)]" >
                                <div className="flex bg-foreground items-center justify-center h-[83px] w-[341px] [clip-path:polygon(100%_0px,100%_70%,90%_100%,0px_100%,0px_30%,10%_0px)]">
                                    <h1 className="text-orange-100 lg:text-5xl text-4xl font-semibold uppercase">
                                        <span className="overflow-hidden">THE FUTURE</span>
                                    </h1>
                                </div>
                            </div>
                            <div className="text-orange-100 lg:text-5xl text-4xl font-semibold uppercase">
                                <span className="overflow-hidden">NFT Marketplace</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="grid lg:grid-cols-6 items-center">
                        <div className="flex justify-end">
                            <div className="h-[225px] w-[225px] border bg-foreground border-b-0 border-base-2 flex items-center justify-center p-4">
                                <p className="text-right text-sm font-medium text-secondary-foreground max-w-[148px] uppercase">RAFLUX support all nft and token</p>
                            </div>
                        </div>

                        <div className="col-span-5 bg-foreground border-t border-base-2 flex h-full items-center">
                            <div>
                                <div className="group flex gap-(--gap) overflow-hidden [--gap:1rem] flex-row p-0 [--duration:20s]">
                                    {/* Marquee */}
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <div className="flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row" key={i}>
                                            {nftDataDummy.filter(item => item.type === 'NFT').map((nft, index) => (
                                                <MarqueeNFT key={`${i}-${index}`} name={nft.name} image={nft.image} direction="left" />
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-6 items-center border-t border-base-2">
                        <div className="col-span-5 bg-foreground h-full items-center border-r border-b border-base-2 ">
                            <div className="h-full flex items-center">
                                <div className="group flex gap-(--gap) overflow-hidden [--gap:1rem] flex-row p-0 [--duration:20s]">
                                    {/* Marquee */}
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <div className="flex shrink-0 justify-around gap-(--gap) animate-marquee-reverse flex-row" key={i}>
                                            {nftDataDummy.filter(item => item.type === 'Token').map((nft, index) => (
                                                <MarqueeNFT key={`${i}-${index}`} name={nft.name} image={nft.image} direction="right" />
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex">
                            <div className="h-[225px] w-[225px] border-r border-b bg-foreground border-base-2 flex items-center justify-center p-4">
                                <p className="text-right text-sm font-medium text-secondary-foreground max-w-[148px] uppercase">On Base Chain</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductVisionSection