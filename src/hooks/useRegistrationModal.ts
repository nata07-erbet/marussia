import { useState } from 'react';
import { usePostRegistrationDataMutation } from '../services/auth-api';

interface IUseRegistrationModal {
    onClickAuthReg?: () => void;
    onSubmitSuccess: () => void;
};

function useRegistrationModal({ onClickAuthReg, onSubmitSuccess }: IUseRegistrationModal) {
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

  const handleRegisterSubmit = () => {
    if (dataRegistrationSuccess) {
      onSubmitSuccess();
      setIsShowPopUpRegister(false);
    } else {
      return;
    }
  };

  const [postData, { isSuccess: dataRegistrationSuccess }] =
    usePostRegistrationDataMutation();

console.log(dataRegistrationSuccess);

  return {
    postData,
    showPopUpRegistration,
    isShowPopUpRegister,
    handleClosePopUpRegister,
    handleClickAuthPass,
    handleRegisterSubmit,
  };
}

export { useRegistrationModal };
