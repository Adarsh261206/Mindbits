import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-[80px]"> {/* padding-top for sticky header */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
