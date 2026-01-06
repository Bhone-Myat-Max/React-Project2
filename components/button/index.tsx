// export default function Button(prop:{text:string, className?: string}){
//     return <a href="#" className={`${prop.className}  border-0 rounded px-5 py-3 bg-orange-600 text-white hover:bg-orange-700  `}>{prop.text}</a>
// }
// export  function ButtonHero(prop:{text:string}){
//     return <a href="#" className=" border-0 rounded px-5 py-3 bg-orange-600 text-white hover:bg-white hover:text-black  ">{prop.text}</a>
// }

// export  function ButtonNormal(prop:{text:string}){
//     return <a href="#" className=" rounded p-2 bg-black text-white">{prop.text}</a>
// }

// export  function NavBtn(prop:{text:string}){
//     return <a href="#" className="border rounded-4xl px-5 py-3 bg-transparent text-white hover:bg-white hover:text-black hover:border-none">{prop.text}</a> 
// }

// import { ReactNode } from "react";

// export default function CardBase(props: { children: ReactNode}){
//     return <div className="overflow-hidden border-solid border border-b-gray-700 rounded">
//         {props.children}
//     </div>
// }


import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

type style = 'primary' | 'secondary' | 'outline' | 'favourite'
export type ButtonProp ={
    icon: ReactNode,
    text: string,
    variants?: style
    className?: string  //optional
    
}
const getStyle =(variants?: style)=>{
    switch (variants) {
        case 'outline':
            return 'bg-tannsparent text-white border-2 border-white hover:bg-white hover:bg-black'
        case 'secondary':
            return 'bg-[#D2D2D2] text-white hover:bg-[#3B3735]'
        case 'favourite':
            return 'bg-white text-[#E76F51] hover:bg-[#E76F51] hover:text-white rounded-lg'
            
        
        default:
             return 'bg-[#E76F51] text-white'
    }
}

export default function Button({text, className, variants, icon} : ButtonProp){
    return <div className={twMerge(className, `cursor-pointer flex rounded-3xl items-center gap-5`, `${getStyle(variants)}`)}>
        {icon && <div className=''>{icon}</div>}
        {text && <button>{text}</button>}
    </div>
}
