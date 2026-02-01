import { StaticImageData } from "next/image"
import nft1 from "../images/nft-1.png"
import nft2 from "../images/nft-2.png"
import nft3 from "../images/nft-3.png"
import nft4 from "../images/nft-4.png"
import nft5 from "../images/nft-5.png"
import token1 from "../images/token-1.png"
import token2 from "../images/token-2.png"
import token3 from "../images/token-3.png"
import token4 from "../images/token-4.png"
import token5 from "../images/token-5.png"

export interface NFTData {
    id: number;
    name: string;
    image: StaticImageData;
    price: number;
    rafflePrice: number;
    quota: number;
    sold: number;
    type: 'NFT' | 'Token'
    saleEnd: string
}

export const nftDataDummy: NFTData[] = [
    {
        id: 1,
        name: "Pudgy Penguin",
        image: nft1,
        price: 200000,
        rafflePrice: 10,
        quota: 50,
        sold: 3,
        type: 'NFT',
        saleEnd: "2026-02-10"
    },
    {
        id: 2,
        name: "Moonbirds",
        image: nft2,
        price: 200000,
        rafflePrice: 10,
        quota: 20,
        sold: 3,
        type: 'NFT',
        saleEnd: "2026-02-28"
    },
    {
        id: 3,
        name: "Doodles",
        image: nft3,
        price: 200000,
        rafflePrice: 10,
        quota: 100,
        sold: 0,
        type: 'NFT',
        saleEnd: "2026-05-20"
    },
    {
        id: 4,
        name: "Milady",
        image: nft4,
        price: 200000,
        rafflePrice: 10,
        quota: 5,
        sold: 3,
        type: 'NFT',
        saleEnd: "2026-03-10"
    },
    {
        id: 5,
        name: "Azuki",
        image: nft5,
        price: 200000,
        rafflePrice: 10,
        quota: 20,
        sold: 3,
        type: 'NFT',
        saleEnd: "2026-02-16"
    },
    {
        id: 6,
        name: "USDC On Base",
        image: token1,
        price: 200000,
        rafflePrice: 10,
        quota: 100,
        sold: 20,
        type: 'Token',
        saleEnd: "2026-03-05"
    },
    {
        id: 7,
        name: "CBBTC On Base",
        image: token2,
        price: 200000,
        rafflePrice: 10,
        quota: 40,
        sold: 10,
        type: 'Token',
        saleEnd: "2026-02-20"
    },
    {
        id: 8,
        name: "WETH On Base",
        image: token3,
        price: 200000,
        rafflePrice: 10,
        quota: 100,
        sold: 30,
        type: 'Token',
        saleEnd: "2026-02-11"
    },
    {
        id: 9,
        name: "WBTC On Base",
        image: token4,
        price: 200000,
        rafflePrice: 10,
        quota: 80,
        sold: 4,
        type: 'Token',
        saleEnd: "2026-02-15"
    },
    {
        id: 10,
        name: "BSX On Base",
        image: token5,
        price: 200000,
        rafflePrice: 10,
        quota: 200,
        sold: 10,
        type: 'Token',
        saleEnd: "2026-03-01"
    },
]