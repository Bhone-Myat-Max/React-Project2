import Image from "next/image";
import Button, { ButtonNormal } from "@/components/button";
// import CardBase from "@/components/button";

export const thousandSeparator = (value: number) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
export default function Campingcard(props: { name: string, price: number, description: string, image: string }) {
    return <div className="border-2 p-3 w-[calc(100%/4-18px)] rounded-lg  ">
        <Image alt="Blank Image" className="w-full object-cover" src={props.image} width={500} height={300}></Image>
        <div>
            <strong className="font-bold">{props.name}</strong><br /><br />
            <span>{thousandSeparator(props.price)}</span> Kyat<br /><br />
            <span>{props.description}</span>
        </div><br />
        <div className="flex justify-end">
            <ButtonNormal text="Detail.." />
        </div>
    </div>
} 