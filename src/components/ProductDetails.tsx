import { Link, Form, redirect, type ActionFunctionArgs, useFetcher } from "react-router-dom";
import type { Product } from "../types";
import { deleteProduct } from "../services/productServices";

export const action = async ({request}: ActionFunctionArgs) => {

   const {id} = Object.fromEntries(await request.formData());

    await deleteProduct(+id)
    return redirect("/")
  
}

const ProductDetails = ({product}: {product: Product }) => {

    const fetcher = useFetcher();

    return(
        <>
            <tr>
                <td className="p-2 border-b-2 border-gray-50 capitalize">{product.name}</td>
                <td className="p-2 border-b-2 border-gray-50">{product.price}</td>
                <td className="p-2 border-b-2 border-gray-50">
                    <fetcher.Form method="POST">
                        <button type="submit" name="id" value={product.id} className="border border-gray-300 p-2 rounded">{product.available ? "Disponible": "No disponible"}</button>
                    </fetcher.Form>
                   
                </td>
                <td className="p-2 border-b-2 border-gray-50">
                    <Link to={`/producto/${product.id}/editar`}>Update</Link>
                    <Form onSubmit={(e) => {
                        if(!confirm("Eliminar")){
                             e.preventDefault()
                        }
                        
                    }} method="POST" action={`products/${product.id}/delete`}>
                        <button type="submit" name="id" value={product.id}>Delete</button>
                    </Form>
                </td>
            </tr>
          
           
        </>
    )
}



export default ProductDetails;