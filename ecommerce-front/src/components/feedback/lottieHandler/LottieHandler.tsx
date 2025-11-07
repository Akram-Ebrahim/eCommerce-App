import Lottie from "lottie-react";
import notFound from '@assets/lottieFiles/notFound.json';
import error from '@assets/lottieFiles/error.json';
import empty from '@assets/lottieFiles/empty.json';
import loading from '@assets/lottieFiles/loading.json';
import success from '@assets/lottieFiles/success.json'

const lottieFilesMap = {
  notFound,
  error,
  empty,
  loading,
  success
}

type LottieHandlerProps = {
  type: keyof typeof lottieFilesMap;
  message?: string;
  className?: string;
}

const LottieHandler = ({type, message}: LottieHandlerProps) => {
  const messageStyle = type === "error" ? {fontSize: "19px", color: "red"} : {fontSize: "19px", marginTop: "30px"};
  return (
    <div className="d-flex flex-column align-items-center">
      <Lottie animationData={lottieFilesMap[type]} style={{width: "400px"}} /> 
      {message && <h3 style={messageStyle}>{message}</h3>}
    </div>
  );
};

export default LottieHandler;
