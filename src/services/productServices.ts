import { DraftProductSchema , productData, productsData, type Product } from "../types"

import axios from "axios"

type AddProductData = {
    [k: string]: FormDataEntryValue;
}

export const addProductToDb = async (data: AddProductData) => {

    try {
        
        const url = `${import.meta.env.VITE_URLDB}/api/products`;

        const result = DraftProductSchema.safeParse({
            name: data.name,
            price: +data.price
        });

        if(result.success){
           
            await axios.post(url, result.data);
            
        }else{
            throw new Error("Datos no válidos")
        }
        
    } catch (error) {
        console.log(error)
    }
    
}

export const getAllProducts = async () => {

    try {

        const url = `${import.meta.env.VITE_URLDB}/api/products`;
        const {data} = await axios(url);
        const result = productsData.safeParse(data.data);
        if(result.success){
            return result.data
        }else {
            throw new Error("invalid request")
        }

        
    } catch (error) {
        console.log(error)
    }

   

    


}

export const getProductByID =async (id: Product["id"]) => {

    try {
        const url = `${import.meta.env.VITE_URLDB}/api/products/${id}`;
        const {data} = await axios(url);
        const result = productData.safeParse(data.data);

        if(result.success){
          return result.data
        }else {
            throw new Error("invalid result")
        }
     } catch (error) {
        console.log(error)
    }
}

export const updateProduct = async (data: AddProductData, id: Product["id"]) => {

    try {

        const url = `${import.meta.env.VITE_URLDB}/api/products/${id}`;

        const result = productData.safeParse({
            name: data.name,
            price: +data.price,
            available: data.available === "true",
            id
        });

        if(result.success){
            const {data} = await axios.put(url, result.data);
            console.log(data)
        }else {
            console.log("product update error")
        }
    } catch (error) {
        console.log(error)
    }
}

export const deleteProduct = async (id: Product["id"]) => {
    try {

        const url = `${import.meta.env.VITE_URLDB}/api/products/${id}`;
        await axios.delete(url);
    } catch (error) {
        console.log(error)
    }
}

export const updateAvailable = async (id: Product["id"]) => {
    try {

        const url = `${import.meta.env.VITE_URLDB}/api/products/${id}`;
        await axios.patch(url);
       
        
    } catch (error) {
        console.log(error)
    }
}







