import Image from 'next/image'
import RaffleIcon from "@/assets/icons/icon-raffle.svg"
import { nftDataDummy } from '@/assets/data/nft-data';

interface HeroProductsProps {
    selectedId: number[];
    index?: number;
}

const HeroProducts = ({ selectedId, index = 0 }: HeroProductsProps) => {
    return (
        nftDataDummy.filter((item) => selectedId.includes(item.id)).map((item, itemIdx) => (
            <div key={`${item.id}-${index}-${itemIdx}`} className="flex items-center justify-center w-full">
                <div className="flex items-center bg-background-2 w-full relative justify-center shadow-sm">
                    <div className="flex flex-col gap-2.5 items-center justify-center w-full relative h-[223px]">
                        <div className="size-2.5 border-l border-t absolute top-2 left-2 border-orange-800" />
                        <div className="size-2.5 border-r border-t absolute top-2 right-2 border-orange-800" />
                        <div className="size-2.5 border-l border-b absolute bottom-2 left-2 border-orange-800" />
                        <div className="size-2.5 border-r border-b absolute bottom-2 right-2 border-orange-800" />
                        <Image src={item.image} alt={item.name} loading="lazy" width={200} height={200} className="object-cover w-[80px] h-[80px] rounded" />
                        <div>
                            <p className="text-orange-100 font-bold uppercase text-center">{item.name}</p>
                            <p className="text-orange-800 text-xs uppercase text-center line-through">${item.price?.toLocaleString()}</p>
                        </div>
                        <div className="flex gap-2 items-center justify-center text-primary">
                            <RaffleIcon />
                            <p className="font-semibold uppercase text-center">{item.rafflePrice}</p>
                        </div>
                    </div>
                </div>
            </div>
        ))
    )
}

export default HeroProducts