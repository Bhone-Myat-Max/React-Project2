import { ReactNode } from "react";

export default function CardBase(props: { children: ReactNode}){
    return <div className="overflow-hidden border-solid border border-b-gray-700 rounded">
        {props.children}
    </div>
}