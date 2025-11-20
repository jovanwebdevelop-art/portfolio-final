import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <main>
      <Sidebar />
      
      <div className="main-content">
        <Navbar />
        <Outlet />
      </div>
    </main>
  );
};

export default Layout;
