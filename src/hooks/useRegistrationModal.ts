import { useEffect, useState } from 'react';
import { usePostRegistrationDataMutation } from '../services/auth-api';
import { IRegisterData } from '../types/types';

interface IUseRegistrationModal {
    onClickAuthReg?: () => void;
    onSubmitSuccess?: () => void;
    onSubmitError?:() => void;
};

function useRegistrationModal({ onClickAuthReg, onSubmitSuccess, onSubmitError }: IUseRegistrationModal) {
  const [isShowPopUpRegister, setIsShowPopUpRegister] = useState(false);

  const showPopUpRegistration = () => {
    if (!isShowPopUpRegister) setIsShowPopUpRegister(true)
  };


  const handleClosePopUpRegister = () => {
    setIsShowPopUpRegister(false);
  };

  const handleClickAuthPass = () => {
    setIsShowPopUpRegister(false);
    onClickAuthReg?.();
  };

  const [postData, { data: dataRegistration, isSuccess: dataRegistrationSuccess }] =
    usePostRegistrationDataMutation();


  const handleRegisterSubmit = (data: IRegisterData) => {
    postData(data);
    };
    
 
    const handleRegisterSubmitSuccess = () => {
        console.log(handleRegisterSubmitSuccess); // не сработало
        setIsShowPopUpRegister(false);
        onSubmitSuccess?.();
    };

    const handleRegisterSubmitError = () => {
      onSubmitError?.();
    };

    useEffect(() => {
      if(dataRegistrationSuccess) {
        handleRegisterSubmitSuccess();
      } else {
        handleRegisterSubmitError()
      }
    }, [dataRegistrationSuccess, handleRegisterSubmitSuccess, handleRegisterSubmitError]);

    console.log(dataRegistrationSuccess); //undefined

  return {
    showPopUpRegistration,
    isShowPopUpRegister,
    handleClosePopUpRegister,
    handleClickAuthPass,
    handleRegisterSubmit,
  };
}

export { useRegistrationModal };

