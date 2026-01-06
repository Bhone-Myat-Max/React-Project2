'use client'

import { useEffect, useState } from "react"
import { Bounce, toast, ToastContainer } from "react-toastify"
type Product = {
    id: number,
    name: string,
    price: number,
}
export default function UseEffect() {
    const notify = () => toast.error('Increase function have some errorrs', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
    });
    const [products, setProducts] = useState<Product[] | undefined>()

    const getAllProducts = async () => {
        let result = await fetch(process.env.NEXT_PUBLIC_BASE_URL + "/product")
        const data: Product[] = await result.json();
        setProducts(data)
    }

    useEffect(() => {
        getAllProducts()
    }, [])
        
    return <div>
        {
            products && products.map((p) => <div key={p.id}><span>{p.name}</span><br /></div>)
        }

        <button onClick={notify} className="px-4 py-2 bg-green-600 rounded">Increase</button>
        <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
            transition={Bounce}
        />
    </div>

}