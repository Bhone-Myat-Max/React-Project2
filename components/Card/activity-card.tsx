import Image, { StaticImageData } from "next/image"
import Card from "."
import Button from "@/components/button"
import { GamepadDirectional, Heart } from "lucide-react"

export type OfferCardProp = {
    image: StaticImageData,
    title: string,
    desc: string
}

export default function ActivityCard({ image, title, desc }: OfferCardProp) {
    return <Card className="w-60">
        <div>
            <div className="relative h-200px">
                <Image alt="iii" className=" w-full object-cover h-[200px] m-auto rounded-xl" src={image} width={500} height={300}></Image>
                <p className="absolute bottom-[3%] left-[30%] bg-white rounded-t-xl p-2 ">$36/night</p>
                <Button className="absolute top-[10%] right-[3%] p-2  " text="" icon={<Heart/>} variants="favourite"/>
            </div>
            
            <div className="flex flex-col text-center">

                <h2 className="font-bold text-2xl">{title}</h2>
                <span >{desc}</span>
            </div>
            <div>
                <Button className="p-3" text="Read More" icon={<GamepadDirectional />} variants="secondary" />
            </div>
        </div>

    </Card>
}