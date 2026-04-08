import { useEffect, useState } from "react";
import "./OutOfStock.css";
import { productService } from "../../../Services/ProductService";
import { notify } from "../../../Utils/Notify";
import { ProductModel } from "../../../Models/ProductModel";
import { ProductCard } from "../ProductCard/ProductCard";

export function OutOfStock() {

    const [products, setProducts] = useState<ProductModel[]>([]);
    
        useEffect(() => {
            productService.getOutOfStock()
                .then(products => setProducts(products))
                .catch(err => notify.error(err));
        }, [])

        
    return (
        <div className="OutOfStock">

			<h2>Out-of-stock Products: </h2>
            
                {products.map(p => <ProductCard key={p.id} product={p} /> )}

        </div>
    );
}
