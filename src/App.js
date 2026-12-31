import './App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Route, Routes } from 'react-router-dom';
import CarManufacturer from './components/CarManufacturer';
import FurnituresiteProject from './components/FurnituresiteProject';
import Blogs from './Blogs';
import ContactMe from './components/ContactMe';
import Home from './components/Home';

export default function App() {
  return (
    <>
      <ToastContainer />
      <nav style={{display:'flex',flexWrap:'wrap',gap:'1.5rem',padding:'24px 6%',background:'#091529'}}>
        <a style={{color:'#50e2cc'}} href="/">Salikur Islam</a>
        <a style={{color:'white'}} href="/#projects">Projects</a>
        <a style={{color:'white'}} href="/contact/">Contact</a>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactMe />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/carproject" element={<CarManufacturer />} />
        <Route path="/furnitureproject" element={<FurnituresiteProject />} />
      </Routes>
    </>
  );
}
