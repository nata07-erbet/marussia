import { useState } from 'react';


interface IUseSuccessModal {
    onSignUp: () => void;
};

function useSuccessModal ({ onSignUp }: IUseSuccessModal) {
   const [ isShowSuccessPopUp, setIsShowSuccessPopUp ] = useState(false);

   const showPopUpSuccess = () => {
    if(!isShowSuccessPopUp) {
      setIsShowSuccessPopUp(true);
    } 
   };

  const handleClickEnterSuccess= () => {
    console.log('setIsShowSuccessPopUp(false)');
    setIsShowSuccessPopUp(false);
    onSignUp();
  };

    const handleClosePopUpSuccess = () => {
      setIsShowSuccessPopUp(false);
    };

  return {
    showPopUpSuccess,
    isShowSuccessPopUp,
    handleClickEnterSuccess,
    handleClosePopUpSuccess
  };
}

export { useSuccessModal };
