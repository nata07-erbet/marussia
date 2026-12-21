import { Outlet } from "react-router-dom";
import { setIsAuthenticated, setProfileData } from '../store/slices/auth-slice';
import { usePostLoginMutation, useGetProfileQuery, usePostLogoutMutation } from "../services/auth-api";
import { useEffect } from "react";
import { Loader } from "../pages/loader";
import { useAppDispatch } from "../hooks/useAppDispatch";


function AuthProvider () {
    const dispatch = useAppDispatch();

    const { data, isLoading } = useGetProfileQuery();
    const [_postLogin, { data: loginData }] = usePostLoginMutation();

    const isLogged = Boolean(loginData?.result);

    useEffect(() =>  {
        if(data) {
            dispatch(setProfileData(data));
            dispatch(setIsAuthenticated(true));
        } else {
            dispatch(setProfileData(null));
            dispatch(setIsAuthenticated(false));
        }
    }, [data]);

    useEffect(() => {
        if(data && isLogged) {
            dispatch(setProfileData(data));
            dispatch(setIsAuthenticated(true))
        }

    },[isLogged, data]);

    return (
        <>
        {isLoading && <Loader />}
        <Outlet/>
        </>
    );
}

export { AuthProvider }