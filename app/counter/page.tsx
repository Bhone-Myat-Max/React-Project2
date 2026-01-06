'use client'

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState<number>(0)

  //Increase Function
  const increase = () => {
    if (count >= 10) {
      alert("Count cannot be more than 10")
      return
    }
    setCount(prev => prev + 1)
  }

  //Decrease Function
  const decrease = () => {
    if (count <= 0) {
      alert("Count cannot be less than 0")
      return
    }
    setCount(prev => prev - 1)
  }

  return (
    <div className="flex justify-center h-screen items-center">
      <div className="w-xl h-[500px] rounded-2xl bg-amber-950 text-white flex flex-col items-center justify-center gap-4">
        <div className="text-3xl">{count}</div>

        <div className="flex gap-4">
          <button onClick={increase} className="px-4 py-2 bg-green-600 rounded">Increase</button>
          <button onClick={decrease} className="px-4 py-2 bg-red-600 rounded">Decrease</button>
        </div>
      </div>
    </div>
  )
}
