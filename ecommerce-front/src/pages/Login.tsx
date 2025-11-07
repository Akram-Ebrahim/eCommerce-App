import { Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { Heading } from '@components/common';
import { Input } from "@components/form";
import { Navigate } from "react-router-dom";
import useLogin from "@hooks/useLogin";


const Login = () => {
  const { 
    register, 
    handleSubmit, 
    submitForm, 
    formErrors, 
    searchParams, 
    accessToken, 
    error, 
    loading
  } = useLogin();
  
  // protected routes >> prevent user access this page while logging in
  if (accessToken) {
    return <Navigate to='/' replace/>
  }
  
  return (
  <>
  <Heading title='User Login' />
  <Row>
    <Col md={{span:6, offset:3}}>
      {searchParams.get("message") === "account_created" && <Alert variant="success">Your account successfully created, please login</Alert>}
      {searchParams.get("message") === "login_required" && <Alert variant="warning">You need to login to view this content</Alert>}
      <Form onSubmit={handleSubmit(submitForm)}>
        <Input 
          label="Email" 
          name="email" 
          error={formErrors.email?.message as string} 
          register={register} 
        />
        <Input 
          type="password" 
          label="Password" 
          name="password" 
          error={formErrors.password?.message as string} 
          register={register} 
        />
        <Button variant="info" type="submit" style={{color: "white"}}>
          {loading === "pending" ? <>Logging <Spinner size="sm"/></> : "Login"}
        </Button>
        { error && <p style={{color: "#DC3545", marginTop: "10px"}}>{error}</p> }
      </Form>
    </Col>
  </Row>
  </>
  );
};

export default Login;
