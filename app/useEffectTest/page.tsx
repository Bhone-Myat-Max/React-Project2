'use client'

import axios from "axios";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  category_id: number;
  category_name: string | null;
  name: string;
  description: string;
  price: number;
  image: string;
  status: string;
};
// import { useState } from "react"
const [products, setProducts] = useState<Product[]>([]);

useEffect(()=>{
    axios
})

// export default function useEffect(){
//     const[products, setProducts]=useState([]);
// }