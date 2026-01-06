import Image, { StaticImageData } from "next/image"
import Card from "."

export type OfferCardProp = {
    image: StaticImageData,
    title: string,
    desc: string
}

export default function OfferCard({ image, title, desc }: OfferCardProp) {
    return <Card>
        <div>
            <Image alt="iii" className=" w-[200] object-cover h-[200] m-auto" src={image} width={500} height={300}></Image>
            <div className="flex flex-col text-center">
               
                <span >{title}</span>
                <span >{desc}</span>
            </div>
        </div>

        </Card>
}