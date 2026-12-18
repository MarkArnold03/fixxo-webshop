import { createContext, useContext, useState } from "react";
import { sampleProducts } from "../data/products";

const ProductContext = createContext()

export const useProductContext = () => {
    return useContext(ProductContext)
}

const apiUrl = "https://kyh-net22.azurewebsites.net/api/products"

// The course API is no longer online, so fall back to local sample data if it fails
const sampleFor = (tag) => tag ? sampleProducts.filter(p => p.tag === tag) : sampleProducts

const fetchProducts = async (path, tag, setter) => {
    try {
        const res = await fetch(`${apiUrl}${path}`)
        if (!res.ok)
            throw new Error(`API responded with ${res.status}`)
        setter(await res.json())
    } catch {
        setter(sampleFor(tag))
    }
}

export const ProductProvider = ({children}) => {
    const [all, setAll] = useState([])
    const [featured, setFeatured] = useState([])
    const [latest, setLatest] = useState([])
    const [popular, setPopular] = useState([])

    const getAllAsync = () => fetchProducts('', null, setAll)
    const getFeaturedAsync = () => fetchProducts('/featured', 'featured', setFeatured)
    const getLatestAsync = () => fetchProducts('/new', 'new', setLatest)
    const getPopularAsync = () => fetchProducts('/popular', 'popular', setPopular)

    return <ProductContext.Provider value={{all, featured, latest, popular,
    getAllAsync, getFeaturedAsync, getLatestAsync, getPopularAsync}}>
        {children}
    </ProductContext.Provider>
}
