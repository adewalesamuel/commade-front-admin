import { useEffect, type PropsWithChildren } from "react";
import { useNavigate } from "react-router-dom";
import { Utils } from "../utils";

export function AuthLayout({children}: PropsWithChildren) {
    const navigation = useNavigate();

    useEffect( () => {
        (async function() {
            if (await Utils.Auth.isLoggedIn())
                navigation('/', {replace: true});
        })();
    }, [navigation])
    
    return <>{children}</>
}
