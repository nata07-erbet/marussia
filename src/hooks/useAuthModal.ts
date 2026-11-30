import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  useGetProfileQuery,
  usePostLoginMutation,
  usePostRegistrationDataMutation
} from '../services/auth-api';
import { AppRoutes } from '../const/const';

interface IUseAuthModal {
  onClickRegistration: () => void
  onClickAuthSign?: () => void
  onClose?: () => void
}
const useAuthModal = ({ onClickRegistration, onClickAuthSign, onClose }: IUseAuthModal) => {


  const { data: profileData, isLoading, error } = useGetProfileQuery();

  const [
    postLogin,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess
    }
  ] = usePostLoginMutation();

  const [isShowPopUpAuth, setIsShowPopUpAuth] = useState(false);

 const showPopUpAuth = () => {
  if(!isShowPopUpAuth) setIsShowPopUpAuth(true);
 };

  const handleClickAuth = () => {
    setIsShowPopUpAuth(true);
    onClickAuthSign?.();
  };

  const handleClosePopUpAuth = () => {
    onClose?.();
    setIsShowPopUpAuth(false)
  };

  const handleAuthSubmit = () => {
    onClose?.();
    setIsShowPopUpAuth(false);
  };

  const handleClickRegistration = () => {
    onClose?.();
    setIsShowPopUpAuth(false);
    onClickRegistration();
  };

  return {
    postLogin,
    showPopUpAuth,
    isShowPopUpAuth,
    handleClickAuth,
    handleClosePopUpAuth,
    handleAuthSubmit,
    handleClickRegistration
  };
};

export { useAuthModal };
