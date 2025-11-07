import { Navigate } from "react-router-dom";
import { Form, Button, Row, Col, Spinner } from 'react-bootstrap';
import { Heading } from '@components/common';
import { Input } from "@components/form";
import useRegister from "@hooks/useRegister";

const Register = () => {
  const {
    register,
    handleSubmit,
    submitForm,
    formErrors,
    emailAvailabilityStatus,
    emailOnBlurHandler,
    accessToken,
    loading,
    error
  } = useRegister();
  
  // protected routes >> prevent user access this page while logging in
  if (accessToken) {
    return <Navigate to={'/'} replace/>
  }
  
  return (
  <>
  <Heading title='User Registeration' />
  <Row>
    <Col md={{span:6, offset:3}}>
      <Form onSubmit={handleSubmit(submitForm)}>
        <Input 
          label="First Name" 
          name="firstName" 
          error={formErrors.firstName?.message} 
          register={register}
        />
        <Input 
          label="Last Name" 
          name="lastName" 
          error={formErrors.lastName?.message} 
          register={register} 
        />
        <Input 
          label="Email" 
          name="email" 
          error={
            formErrors.email?.message ? formErrors.email.message : 
            emailAvailabilityStatus === "notAvailable" ? "This email is not valid for use" :
            emailAvailabilityStatus === "failed" ? "Error from server" : ""
          }
          register={register}
          onBlur={emailOnBlurHandler}
          formText={emailAvailabilityStatus==="checking" ? "Checking the availability of email address, please wait a moment..." : ""}
          success={emailAvailabilityStatus==="available" ? "This email is valid for use" : ""}
          disabled={emailAvailabilityStatus==="checking"}
        />
        <Input 
          type="password" 
          label="Password" 
          name="password" 
          error={formErrors.password?.message} 
          register={register} 
        />
        <Input 
          type="password" 
          label="Confirm Password" 
          name="confirmPassword" 
          error={formErrors.confirmPassword?.message} 
          register={register} 
        />
        <Button variant="info" type="submit" style={{color: "white"}} disabled={emailAvailabilityStatus==="checking" || loading === "pending"}>
          {loading === "pending" ? <>Sending <Spinner size="sm"/></> : "Submit"}
        </Button>
        { error && <p style={{color: "#DC3545", marginTop: "10px"}}>{error}</p> }
      </Form>
    </Col>
  </Row>
  </>
  );
};

export default Register;
