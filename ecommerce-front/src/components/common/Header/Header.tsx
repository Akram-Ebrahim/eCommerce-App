import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { authLogout } from '@store/auth/authSlice';
import { NavLink } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import styles from './styles.module.css';
import { Badge, NavDropdown } from 'react-bootstrap';
import HeaderLeftBar from './HeaderLeftBar/HeaderLeftBar';
import { actGetWishlist } from '@store/wishlist/wishlistSlice';
const { headerContainer, headerLogo } = styles;

const Header = () => {
  const dispatch = useAppDispatch();
  const { user, accessToken } = useAppSelector(state => state.auth);

  useEffect(() => {
    if (accessToken) {
      dispatch(actGetWishlist("productIds"))
    }
  },[dispatch, accessToken])
  return (
    <header>
      <div className={headerContainer}>
        <h1 className={headerLogo}>
          <span>Our</span> <Badge bg='info'>eCom</Badge>
        </h1>
        <HeaderLeftBar />
      </div>
      <Navbar expand="lg" className="bg-body-tertiary" bg='dark' data-bs-theme="dark">
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/categories">Categories</Nav.Link>
              <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            </Nav>
            <Nav>
              {!accessToken ? (
                <>
                  <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                  <Nav.Link as={NavLink} to="/register">Register</Nav.Link>
                </>
              ) : (
                <NavDropdown title={`Welcome ${user?.firstName}`} id="basic-nav-dropdown">
                  <NavDropdown.Item as={NavLink} to={'/account'} end>Account</NavDropdown.Item>
                  <NavDropdown.Item as={NavLink} to={'account/orders'}>Orders</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item as={NavLink} to={'/'} onClick={() => {dispatch(authLogout())}}>Logout</NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
