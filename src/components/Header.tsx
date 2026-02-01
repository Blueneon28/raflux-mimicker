'use client'

import Image from "next/image"
import { Button } from "./ui/button"
import logo from "@/assets/images/img-logo.png"

export const Header = () => {
    return (
        <header className="fixed h-[60px] top-0 z-100 w-full px-4 lg:px-6 bg-background border-b border-placeholder text-white transition-colors duration-300">
            <nav className="flex h-full items-center justify-between">
                <Image src={logo} alt="Logo" className="h-6 w-auto" />
                <Button size="sm" className="uppercase font-semibold text-xs" onClick={() => { window.open('https://app.raflux.io', '_blank') }}>Get Started</Button>
            </nav>
        </header>
    )
}
