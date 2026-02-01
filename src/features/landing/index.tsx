import { LandingProvider } from "./contexts"
import HeroSection from "./sections/HeroSection"
import ProductVisionSection from "./sections/ProductVisionSection"
import ProductExcellenceSection from "./sections/ProductExcellenceSection"
import MarqueeTaglineSection from "./sections/MarqueeTaglineSection"
import HowItWorkSection from "./sections/HowItWorkSection"
import ShowcaseSection from "./sections/ShowcaseSection"
import FooterSection from "./sections/FooterSection"
import HelpSupportModal from "./components/HelpSupportModal"

const LandingPage = () => {
    return (
        <LandingProvider>
            <HeroSection />
            <ProductVisionSection />
            <ProductExcellenceSection />
            <MarqueeTaglineSection />
            <HowItWorkSection />
            <ShowcaseSection />
            <FooterSection />
            <HelpSupportModal />
        </LandingProvider>
    )
}

export default LandingPage