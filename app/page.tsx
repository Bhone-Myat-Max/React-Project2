// import Image from "next/image";
'use client'

import { useState } from "react";

const items = [1, 2, 3, 4, 5, 6, 7, 7, 8, 9]



export default function Home() {

  const [show, setshow] = useState<Boolean>(false)
  const handleShown = () =>{
    setshow(!show)
  }
  return (
    <div className="">
      <ul>
        {
          items.map((item, index) => <li key={index}>{item}</li>)
        }
      </ul>
       {
      show ? <h1 className="font-bold text-3xl">Hello</h1>  : ''
    }
    <button onClick={handleShown}>{show ? 'hide' : 'show'}</button>
    </div>
   
  );
}
