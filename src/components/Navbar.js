import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';

function NavbarApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Sembunyikan navbar pada halaman auth
  const authPaths = ['/login', '/register'];
  if (authPaths.includes(location.pathname)) return null;

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand className="fw-bold" onClick={() => navigate('/dashboard')} style={{cursor: 'pointer'}}>
          Latihan Frontend
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/dashboard')}>Dashboard</Nav.Link>
          </Nav>
          <div className="d-flex">
            {token ? (
              <Button variant="outline-danger" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <>
                <Button variant="outline-primary" className="me-2" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button onClick={() => navigate('/register')}>Register</Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarApp;
