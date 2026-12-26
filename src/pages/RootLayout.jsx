import { Outlet } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';

import ThemeProvider from 'react-bootstrap/ThemeProvider';

export default function RootLayout(props) {
  return (
    <ThemeProvider
      breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']}
      minBreakpoint="xxs"
    >
      <div className="d-flex flex-column min-vh-100">
        <Navbar bg="light" expand="lg">
          <Container>
            <Navbar.Brand href="/">Assessments</Navbar.Brand>
          </Container>
        </Navbar>
        <Outlet />
        <footer className="footer mt-auto">
          <div className="container text-center">
            <div className="small text-muted">
              Version {props.version} &bull; &nbsp;
              <a href="https://github.com/phyiction/assess-app/issues/new">
                Report Bug
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}
