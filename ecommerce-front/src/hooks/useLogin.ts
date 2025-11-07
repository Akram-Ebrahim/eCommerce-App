import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { useSearchParams, useNavigate } from "react-router-dom";
import { actAuthLogin, resetUI } from "@store/auth/authSlice";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type signInType } from "@validations/signInSchema"

const useLogin = () => {
  const dispatch = useAppDispatch();
  const { accessToken, error, loading } = useAppSelector(state => state.auth)
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { 
    register, 
    handleSubmit, 
    formState: {errors: formErrors},
  } = useForm<signInType>({
    resolver: zodResolver(signInSchema),
    mode: "onBlur"
  });
  
  const submitForm: SubmitHandler<signInType> = async (data) => {
    // clear search params after click submit
    if (searchParams.get("message")) {
      setSearchParams("");
    }
    dispatch(actAuthLogin(data))
    .unwrap()
    .then(() => {
      navigate("/");
    })
  }

  useEffect(() => {
    return () => {
      dispatch(resetUI())
    }
  },[dispatch])

  return {
    register, 
    handleSubmit, 
    submitForm, 
    formErrors, 
    searchParams, 
    accessToken, 
    error, 
    loading
  }
};

export default useLogin;
