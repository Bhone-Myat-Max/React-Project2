// import Image from "next/image";
// import CardBase from "./cardBase";
// import Button, {ButtonNormal} from "@/components/button"


// export const thousandSeparator = (value: number) =>{
//     return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
// } 
// export default function Card(props: {name:string, amount: number, description:string}){
//     return <CardBase>
//     <div className="shadow-2xs">
//         <Image alt="iii" className="w-full object-cover" src="https://placehold.co/600x400" width={500} height={300}></Image>
//             <div>
//                 <span className="text-2xl">{props.name}</span>
//                 <span >{props.description}</span>
//                 <span >{props.amount}</span>
//             </div>
//         <div className="flex justify-end">
//             <ButtonNormal text="Add to Card"/>
            
//         </div>
//     </div>
//     </CardBase>
// }

import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

export type CardProp ={
    children: ReactNode,
    className?: string
}
export default function Card ({children,className} : CardProp){
    return <div className={twMerge(className, 'rounded-3xl bg-white p-6')}>{children}</div>
}