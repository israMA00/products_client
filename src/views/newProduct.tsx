import { Link, Form, useActionData,redirect, type ActionFunctionArgs } from "react-router-dom";
import Alert from "../components/Alert";
import { addProductToDb } from "../services/productServices";
import InputForm from "../components/Form";

export const action = async ({request}:ActionFunctionArgs) => {

    const data = Object.fromEntries(await request.formData());
    let error: string = "";

    if(Object.values(data).some(value => value.toString().trim() === '')){
        error = "Llenar todos los campos";
        return error;
    }
    await addProductToDb(data);
    return redirect("/")



}

const NewProduct = () => {

    const error = useActionData();

    return(
        <>
            
            <div className="flex justify-between items-center bg-gray-100 p-5">
                <p className="text-blue-950 font-bold text-2xl" >Registrar nuevo producto</p>
                <Link to={"/"} className="bg-blue-950 text-white font-bold p-2">Ver productos</Link>
            </div>

            <Form method= "POST" className="space-y-6 mt-10">
                
                {error && <Alert>{error}</Alert>}

                <InputForm/>

                <div className="flex flex-col gap-4">
                    <input value= "Registrar producto" className="p-2 rounded-sm bg-blue-950 text-white font-bold" id="productName" placeholder="Ej. 100, 1000, 10000 " type="submit"/>
                </div>

            </Form>
      
        </>
    )
}

export default NewProduct;

