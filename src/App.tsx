import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import About from '@/pages/About';
import Request from '@/pages/Request';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="/request" element={<Request />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <footer className="border-t py-8 mt-16">
            <div className="container text-center text-muted-foreground px-4">
              <p className="mb-2 text-sm md:text-base">© 2024 Destiny 3D Prints. All rights reserved.</p>
              <p className="text-xs md:text-sm">
                Destiny and all related content are trademarks of Bungie. This is a fan-made project.
              </p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;

