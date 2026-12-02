import { useState } from "react";

function useTrailerShow() {
  const [isShowTailer, setIsShowTailer] = useState(false);
  
  const handleToggleTrailer = () => {
    if(!isShowTailer) {
      setIsShowTailer(true)
    }
  };

 const  handleCloseTrailer = () => {
  setIsShowTailer(false)
 }

  return {
    isShowTailer,
    handleCloseTrailer,
    handleToggleTrailer,
  };
}

export { useTrailerShow };
