'use client'

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import SellerBenefit from "@/assets/data/seller-benefits.json"
import BuyerBenefit from "@/assets/data/buyer-benefits.json"
import UserBenefit from "../components/UserBenefit"

gsap.registerPlugin(ScrollTrigger);

const ProductExcellenceSection = () => {
  const container = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || !row.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const scrollWidth = row.current!.scrollWidth;
      const viewportWidth = window.innerWidth;
      const xTranslate = -(scrollWidth - viewportWidth);

      gsap.to(row.current, {
        x: xTranslate,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    });
  }, { scope: container });

  return (
    <section ref={container} className="border-base-2 relative border-b bg-foreground overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-6 pointer-events-none">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className={`border-base-2 h-full border-r ${index !== 0 && index !== 3 ? 'col-span-2' : ''}`} />
        ))}
      </div>

      <div className="flex w-full items-center gap-2 py-20 lg:h-screen lg:py-100">
        <div ref={row} className="border-base-2 flex gap-12 max-lg:flex-col lg:gap-2 lg:border-y w-fit">
          <UserBenefit id={1} title={SellerBenefit.title} benefits={SellerBenefit.benefits} tagline={SellerBenefit.tagline} />
          <UserBenefit id={2} title={BuyerBenefit.title} benefits={BuyerBenefit.benefits} tagline={BuyerBenefit.tagline} />
        </div>
      </div>
    </section>
  )
}

export default ProductExcellenceSection