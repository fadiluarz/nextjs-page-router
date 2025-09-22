import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, selectAllProducts } from "@/redux/reducers/products/productSlice";
import Product_Item from "@/components/Product_Item";
export default function Products({ value }) {
    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5" style={{padding:'30px'}}>
            {products.map((product) => (
                <Product_Item key={product.id} product={product} />
            ))}

        </div>
    );
}