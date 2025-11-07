import { LottieHandler } from "@components/feedback";
import { Suspense } from "react";

const CustomSuspenseWithFallback = ({children}: {children: React.ReactNode}) => {
  return (
    <Suspense fallback={<LottieHandler type="loading" message="Loading Please Wait..."/>}>
      {children}
    </Suspense>);
};

export default CustomSuspenseWithFallback;
