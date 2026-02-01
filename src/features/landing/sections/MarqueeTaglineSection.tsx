
const MarqueeTaglineSection = () => {
    return (
        <section className='border-base-2 flex h-[280px] items-center justify-center border-b bg-foreground'>
            <div className='w-full'>
                <div className='group flex gap-(--gap) overflow-hidden flex-row p-0 [--duration:100s] [--gap:200px]'>
                    {Array.from({ length: 10 }).map((_, index) => (
                        <div key={index} className='flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row'>
                            {Array.from({ length: 20 }).map((_, indexNested) => (
                                <div key={indexNested} className='relative h-fit w-full max-w-[380px] max-lg:space-y-4 lg:max-w-[695px]'>
                                    <p className={`text-secondary right-4 text-sm lg:absolute lg:max-w-[143px] lg:text-right ${indexNested % 2 !== 0 ? 'top-4' : 'bottom-4'}`}>{indexNested % 2 !== 0 ? '// EVM COMPATIBLE (BASE)' : '// CHAINLINK VRF'}</p>
                                    <p className={`text-orange-100 text-4xl font-semibold uppercase lg:text-[72px]`}>{indexNested % 2 !== 0 ? 'Fair. transparent. fun' : 'Trusted Randomness'}</p>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MarqueeTaglineSection