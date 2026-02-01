'use client'
import { useEffect, useState, useRef, useMemo, Fragment } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

interface CountdownNFTProps {
    endDate: string
}

const CountdownNumber = ({ value }: { value: number }) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [displayValue, setDisplayValue] = useState(value)
    const [nextValue, setNextValue] = useState<number | null>(null)

    useGSAP(
        () => {
            if (value !== displayValue && nextValue === null) {
                setNextValue(value)

                const current = containerRef.current?.querySelector('.current-value')
                const incoming = containerRef.current?.querySelector('.incoming-value')

                if (current && incoming) {
                    const tl = gsap.timeline({
                        onComplete: () => {
                            setDisplayValue(value)
                            setNextValue(null)
                            gsap.set(current, { y: '0%', opacity: 1 })
                        },
                    })

                    tl.to(current, {
                        y: '-100%',
                        opacity: 0,
                        duration: 0.9,
                        ease: 'power4.inOut',
                    })
                    tl.fromTo(
                        incoming,
                        { y: '100%', opacity: 0 },
                        {
                            y: '0%',
                            opacity: 1,
                            duration: 0.9,
                            ease: 'power4.inOut',
                        },
                        '<'
                    )
                }
            }
        },
        { dependencies: [value], scope: containerRef }
    )

    return (
        <div
            ref={containerRef}
            className="relative flex h-[1.5em] items-center justify-center overflow-hidden"
        >
            <span className="current-value relative">
                {displayValue}
            </span>
            <span className="incoming-value absolute inset-0 flex items-center justify-center opacity-0">
                {nextValue !== null ? nextValue : ''}
            </span>
        </div>
    )
}

const CountdownNFT = ({ endDate }: CountdownNFTProps) => {
    const targetDate = useMemo(() => new Date(`${endDate}T00:00:00`).getTime(), [endDate])
    const [timeLeft, setTimeLeft] = useState(0)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        setTimeLeft(Math.max(0, targetDate - Date.now()))

        const interval = setInterval(() => {
            setTimeLeft(Math.max(0, targetDate - Date.now()))
        }, 1000)

        return () => clearInterval(interval)
    }, [targetDate])

    if (!isMounted) {
        return (
            <div className="text-primary flex w-fit items-center justify-center gap-2 text-sm font-medium opacity-0">
                0D:0H:0M:0S
            </div>
        )
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60)
    const seconds = Math.floor((timeLeft / 1000) % 60)

    const units = [
        { label: 'D', value: days },
        { label: 'H', value: hours },
        { label: 'M', value: minutes },
        { label: 'S', value: seconds },
    ]

    return (
        <div className="text-primary flex w-fit items-center justify-center gap-2 text-sm font-medium">
            {units.map((unit, index) => (
                <Fragment key={unit.label}>
                    <div className="relative inline-flex items-center overflow-hidden text-center">
                        <CountdownNumber value={unit.value} />
                        <span>{unit.label}</span>
                    </div>
                    {index !== units.length - 1 && <span className="">:</span>}
                </Fragment>
            ))}
        </div>
    )
}

export default CountdownNFT