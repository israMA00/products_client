import {  useLoaderData, type LoaderFunctionArgs, Form, type ActionFunctionArgs, redirect, useActionData } from "react-router-dom";
import { getProductByID, updateProduct } from "../services/productServices";
import type { Product } from "../types";
import Alert from "../components/Alert";
import InputForm from "../components/Form";

const optionsAvailable = [
    {
        name: "Disponible",
        value: true
    },
    {
        name: "No disponible",
        value: false
    }
]



export const loader = async ({params}:LoaderFunctionArgs ) => {

    const {id} = params;
    
    if(id !== undefined){
        const product = await getProductByID(+id);
        return product
       
    }
}

export const action = async ({request, params}:ActionFunctionArgs) => {

    const data = Object.fromEntries(await request.formData());
    let error: string = "";

    if(Object.values(data).some(value => value.toString().trim() === '')){
        error = "Llenar todos los campos"
        return error
    }

    //send
    if(params.id !== undefined){
        await updateProduct(data, +params.id);
        return redirect("/")
    }

}

export const UpdateProduct = () => {

    const product = useLoaderData() as Product;
    const error = useActionData() as string;
   
    return(
       
        <Form method= "POST" className="space-y-6 mt-10">

             {error && <Alert>{error}</Alert>}
          
            <InputForm
                product = {product}
            />

            <div className="flex flex-col gap-4">
                <label className="font-bold text-blue-950" htmlFor="productAvailable">Disponibilidad del producto</label>
                <select defaultValue={product.available.toString()} className="p-2 rounded-sm bg-gray-50" id="productAvailable" name="available">
                    {optionsAvailable.map(input => (
                        <option key={input.name} value={input.value.toString()}>{input.name}</option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-4">
                <input value= "Guardar cambios" className="p-2 rounded-sm bg-blue-950 text-white font-bold" id="productName" placeholder="Ej. 100, 1000, 10000 " type="submit"/>
            </div>
          
        </Form>
      
    )
}

export default UpdateProduct;

