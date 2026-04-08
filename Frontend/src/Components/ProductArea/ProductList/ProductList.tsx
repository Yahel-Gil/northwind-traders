import { useEffect, useState } from "react";
import "./ProductList.css";
import { productService } from "../../../Services/ProductService";
import { ProductModel } from "../../../Models/ProductModel";
import { ProductCard } from "../ProductCard/ProductCard";
import { notify } from "../../../Utils/Notify";
import { Spinner } from "../../SharedArea/Spinner/Spinner";

export function ProductList() {

    const [products, setProducts] = useState<ProductModel[]>([])

    useEffect(()=>{

        productService.getAllProducts()
            .then(products => setProducts(products))
            .catch(err => notify.error(err));

        // async function fetchData() {
        //     try{
        //     const products = await productService.getAllProducts();
        //     setProducts(products);           
        //     }
        //     catch (err: any) {
        //         notify.err(err.message);
        //     }
        // }

        // fetchData();

    }, [])

    return (
        <div className="ProductList">

                {products.length === 0 && <Spinner />}

                {products.map(p => <ProductCard key={p.id} product={p} /> )}
        
        </div>
    );
}
