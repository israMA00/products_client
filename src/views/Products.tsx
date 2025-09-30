import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom";
import { getAllProducts, updateAvailable } from "../services/productServices";
import type { Product } from "../types";
import ProductDetails from "../components/ProductDetails";


export const loader = async () => {
   const products =  await getAllProducts();
    return products
}


export const action = async ({request}: ActionFunctionArgs) => {

    const {id} = Object.fromEntries(await request.formData());
    await updateAvailable(+id);
}

const Products = () => {

    const products = useLoaderData() as Product[];

    return(
        <>
            <div className="flex justify-between items-center bg-gray-100 p-5">
                <p className="text-blue-950 font-bold text-2xl" >Adminitrar productos</p>
                <Link to={"/productos/nuevo"} className="bg-blue-950 text-white font-bold p-2">Crear producto</Link>

            </div>

            {products.length > 0 && (

                <table className="w-full mt-10">

                    <thead className="bg-gray-200">
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Disponibilidad</th>
                            <th>Acciones</th>
                        </tr>
                       
                    </thead>

                    <tbody className="text-center">
                        {
                            products.map(product => (
                                <ProductDetails
                                    key = {product.id}
                                    product = {product}
                                />
                            ))
                        }
                        
                    </tbody>

                </table>

              
            )}

        </>
    )
}

export default Products;