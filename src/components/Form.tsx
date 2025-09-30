import type { Product } from "../types";



const InputForm = ({product}: {product?: Product}) => {

    return(

        <>
            <div className="flex flex-col gap-4">
                <label className="font-bold text-blue-950" htmlFor="productName">Esribe el nombre del producto</label>
                <input defaultValue={product?.name} className="p-2 rounded-sm bg-gray-50" id="productName" placeholder="Ej. Monitor 10 pulgadas" type="text" name="name"/>
            </div>
            <div className="flex flex-col gap-4">
                <label className="font-bold text-blue-950" htmlFor="productPrice">Esribe el precio del producto</label>
                <input defaultValue={product?.price} className="p-2 rounded-sm bg-gray-50" id="productPrice" placeholder="Ej. 100, 1000, 10000 " type="number" name="price"/>
            </div>
           
        </>

        

    )
}

export default InputForm