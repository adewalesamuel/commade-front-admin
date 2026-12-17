import { Outlet, useNavigate } from "react-router-dom"
import { Components } from "../components"
import { useEffect, type PropsWithChildren } from "react"
import { CONSTS } from "../constants"
import { Utils } from "../utils"
import { ToastContainer } from "react-toastify/unstyled"

export function MainLayout({children}: PropsWithChildren) {
    const navigation = useNavigate();

    useEffect( () => {
        (async function() {
            if (!(await Utils.Auth.isLoggedIn()))
                navigation(CONSTS.ROUTES.LOGIN, {replace: true});
        })();
    }, [navigation])
    return (
        <div className="d-flex flex-column min-vh-100">
            <Components.Header />
    
            <div className="d-flex flex-grow-1">
                <Components.Sidebar />
                <main className="flex-grow-1 bg-light p-3 p-md-4" style={{ minWidth: 0 }}>
                    <Outlet />
                    {children}
                </main>
            </div>
    
            <Components.Footer />
            <ToastContainer />
        </div>
    )
} 
