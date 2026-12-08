import { Outlet } from "react-router-dom";
import { setIsAuthenticated, setProfileData } from '../store/slices/auth-slice';
import { usePostLoginMutation, useGetProfileQuery } from "../services/auth-api";
import { useEffect } from "react";
import { Loader } from "../pages/loader";
import { useAppDispatch } from "../hooks/useAppDispatch";


function AuthProvider () {
    const { data, isLoading } = useGetProfileQuery();
    const dispatch = useAppDispatch();

    const [_, { data: loginData }] = usePostLoginMutation();
    const isLogged = Boolean(loginData?.result);

    useEffect(() =>  {
        if(data) {
            dispatch(setProfileData(data));
            dispatch(setIsAuthenticated(true));
        } else {
            dispatch(setProfileData(undefined));
            dispatch(setIsAuthenticated(false));
        }
    }, [data]);

    useEffect(() => {
        if(isLogged) {
            dispatch(setProfileData(data));
            dispatch(setIsAuthenticated(true))
        }

    },[isLogged]);

    return (
        <>
        {isLoading && <Loader />}
        <Outlet/>
        </>
    );
}

export { AuthProvider }