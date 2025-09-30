import { Outlet } from "react-router-dom";

const Layout = () => {

    return(
        <>
            <header className="w-full p-5 bg-blue-800">
                <p className="font-bold text-white text-2xl text-center uppercase">Administrador de productos</p>
            </header>

            <div className="w-full max-w-5xl mx-auto mt-10">
                 <Outlet/>
            </div>

           
        </>
    )
}

export default Layout;