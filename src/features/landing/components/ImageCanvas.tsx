import Image from 'next/image'
import CanvasImage from "@/assets/images/img-canvas.png"

const ImageCanvas = () => {
    return (
        <Image src={CanvasImage} alt="canvas" width={500} height={500} className="w-full h-full object-cover" />
    )
}

export default ImageCanvas