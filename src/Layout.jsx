import Nav from './Nav';
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <>
      <Nav />
      <main className="main-content">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
