
const RafluxMarquee = () => {
    const marqueeItems = [
        "NFTs starting from just $10!",
        "Join the wave",
        "More liquid than opensea",
        "Start selling on raflux"
    ]

    return (
        <div className="group flex gap-(--gap) overflow-hidden [--duration:40s] flex-row p-0 [--gap:100px] lg:[--gap:200px]">
            {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className="flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row">
                    {marqueeItems.map((item, index) => (
                        <span key={index} className="text-secondary-foreground text-[10px] uppercase">{item}</span>
                    ))}
                </div>
            ))}
        </div>
    )
}

export default RafluxMarquee