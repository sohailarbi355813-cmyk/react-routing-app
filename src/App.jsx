import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const [bagCount, setBagCount] = useState(0);

  function handleAddToBag() {
    setBagCount((count) => count + 1);
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar bagCount={bagCount} />

        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/products"
                element={<Products onAddToBag={handleAddToBag} />}
              />
              <Route
                path="/products/:id"
                element={<ProductDetail onAddToBag={handleAddToBag} />}
              />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Catch-all route for unmatched URLs */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
