import { LottieHandler } from "@components/feedback";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <Container>
      <div className="d-flex flex-column align-items-center" style={{position: "relative"}}>
        <LottieHandler type="notFound" />
        <Link to="/" replace={true} style={{zIndex: "100"}}>
          How about going back to safety?
        </Link>
      </div>
    </Container>
  );
};

export default Error;