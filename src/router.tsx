import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Products from "./views/Products";
import NewProduct from "./views/newProduct";
import { action as newProductAction } from "./views/newProduct";
import { loader as productsLoader, action as productsAction } from "./views/Products";
import UpdateProduct from "./views/UpdateProduct";
import { loader as updateProductLoader, action as updateProductAction } from "./views/UpdateProduct";
import { action as productDetailsAction } from "./components/ProductDetails";


const Router = createBrowserRouter([

    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                index: true,
                element: <Products/>,
                loader: productsLoader,
                action: productsAction,
                hydrateFallbackElement: <p>Cargando...</p>
            },
            {
                path: "productos/nuevo",
                element: <NewProduct/>,
                action: newProductAction,
                hydrateFallbackElement: <p>Cargando...</p>
            },
            {
                path: "producto/:id/editar",
                element: <UpdateProduct/>,
                loader: updateProductLoader,
                action: updateProductAction,
                hydrateFallbackElement: <p>Cargando...</p>
            },
            {
                path: "products/:id/delete",
                action: productDetailsAction

            }
        ]
    }
]);

export default Router;