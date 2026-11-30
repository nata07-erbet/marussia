import { Outlet } from "react-router-dom";
import { usePostLoginMutation, useGetProfileQuery } from "../services/auth-api";
import { useEffect, useState } from "react";
import { Loader } from "../pages/loader";


function AuthProvider () {
    
    const { data, isLoading } = useGetProfileQuery();
    const [ isAuthenticated, setIsAuthenticated ] = useState(false);

    const [_, { data: loginData }] = usePostLoginMutation();
    const isLogged = Boolean(loginData?.result);

    useEffect(() =>  {
        if(data) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
    }, [data]);

    useEffect(() => {
        if(isAuthenticated && isLogged) {
            setIsAuthenticated(true);
        }

    },[isLogged, isAuthenticated]);

    console.log(isAuthenticated, data, isLogged); 

    return (
        <>
        {isLoading && <Loader />}
        <Outlet context={{isAuthenticated,  profileData: data}}/>
        </>
    );
}

export { AuthProvider }