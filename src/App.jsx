import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const [bagCount, setBagCount] = useState(0);
  const addToBag = () => setBagCount((n) => n + 1);

  return (
    <BrowserRouter>
      <div className="shell">
        <Navbar bagCount={bagCount} />
        <main className="wrap main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products onAdd={addToBag} />} />
            <Route path="/products/:id" element={<ProductDetail onAdd={addToBag} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="wrap">&copy; 2026 Northline Gear</div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
