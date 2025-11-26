import { useEffect, useState } from "react"

export const useProducts = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)

    useEffect(() => {
        let isMounted = true
        const loadProducts = async () => {
            try {
                setIsLoading(true)
                const data = await fetch("https://fakerapi.it/api/v2/products?_quantity=10000")

                const res = await data.json()
                if (isMounted) {
                    setProducts(res.data)
                }
            } catch (error: any) {
                setError(error)
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        } 
        
        loadProducts()

        return () => {
            isMounted = false
        }
             /*
          .then((res) => res.json())
          .then((data) => setProducts(data['data']));
          */
      }, []);


    return {
        products, isLoading, error
    }
}
