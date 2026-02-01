import Image, { StaticImageData } from "next/image"

interface MarqueeNFTProps {
    name: string;
    image: StaticImageData;
    direction: 'left' | 'right';
}

const MarqueeNFT = ({ name, image, direction }: MarqueeNFTProps) => {
    return (
        <div className="flex shrink-0 justify-around gap-(--gap)">
            <div className="flex w-[210px] h-[180px] items-center justify-center border-x border-placeholder flex-col gap-4">
                <div className="h-[108px] w-[108px] relative flex items-center justify-center">
                    <div className="size-2.5 border-l border-t absolute top-0 left-0 border-orange-800" />
                    <div className="size-2.5 border-r border-t absolute top-0 right-0 border-orange-800" />
                    <div className="size-2.5 border-l border-b absolute bottom-0 left-0 border-orange-800" />
                    <div className="size-2.5 border-r border-b absolute bottom-0 right-0 border-orange-800" />
                    <Image src={image} alt={name} loading="lazy" width={200} height={200} className="object-cover w-[80px] h-[80px] rounded" />
                </div>
                <p className="text-orange-100 text-sm uppercase">{name}</p>
            </div>
        </div>
    )
}

export default MarqueeNFT