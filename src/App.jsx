import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/layouts/Navbar';
import Footer from './components/layouts/Footer';
import Home from './components/pages/Home';
import Products from './components/pages/Products';
import ProductDetail from './components/pages/ProductDetail';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import NotFound from './components/pages/NotFound';

export default function App() {
  const [bagCount, setBagCount] = useState(0);
  const addToBag = () => setBagCount((n) => n + 1);

  return (
    <div className="shell">
      <Navbar bagCount={bagCount} />
      <main className="wrap main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products onAdd={addToBag} />} />
          <Route path="/products/:id" element={<ProductDetail onAdd={addToBag} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
