import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import { actAuthRegister, resetUI } from "@store/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type signUpType } from "@validations/signUpSchema"
import useCheckEmailAvailability from "@hooks/useCheckEmailAvailability";

const useRegister = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { accessToken, loading, error } = useAppSelector(state => state.auth);
  
  const { 
    register, 
    handleSubmit,
    getFieldState,
    trigger,
    formState: {errors: formErrors},
  } = useForm<signUpType>({
    resolver: zodResolver(signUpSchema),
    mode: "onBlur"
  });
  
  const { checkEmailAvailability, emailAvailabilityStatus, enteredEmail, resetCheckEmailAvailability } = useCheckEmailAvailability()

  const emailOnBlurHandler = async (e: React.FocusEvent<HTMLInputElement>) => {
    await trigger("email");
    const value = e.target.value;
    const { isDirty, invalid } = getFieldState("email");
    if (isDirty && !invalid && value !== enteredEmail) {
      // checking
      checkEmailAvailability(value);
    }

    if (isDirty && invalid && enteredEmail) {
      resetCheckEmailAvailability();
    }
  }

  const submitForm: SubmitHandler<signUpType> = async (data) => {
    const { firstName, lastName, email, password } = data;
    dispatch(actAuthRegister({firstName, lastName, email, password}))
    .unwrap()
    .then(() => {
      navigate("/login?message=accound_created");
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
    emailAvailabilityStatus,
    emailOnBlurHandler,
    accessToken,
    loading,
    error
  }
}

export default useRegister;