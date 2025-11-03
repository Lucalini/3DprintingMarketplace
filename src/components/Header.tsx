import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import raidSymbol from '@/assets/RaidSymbol.png';

const Header = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4">
        <div className="mr-4 md:mr-8 flex">
          <Link to="/" className="mr-2 md:mr-6 flex items-center space-x-2 md:space-x-3">
            <img src={raidSymbol} alt="Destiny Raid Symbol" className="h-8 w-8 md:h-10 md:w-10" />
            <span className="font-bold text-base md:text-xl text-foreground hidden sm:inline">
              Destiny 3D Prints
            </span>
          </Link>
        </div>
        <nav className="flex items-center space-x-3 md:space-x-6 text-xs md:text-sm font-medium flex-1">
          <Link
            to="/"
            className="transition-colors hover:text-foreground/80 text-foreground"
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="transition-colors hover:text-foreground/80 text-foreground/60 hidden sm:inline"
          >
            About
          </Link>
          <Link
            to="/request"
            className="transition-colors hover:text-foreground/80 text-foreground/60 hidden md:inline"
          >
            Request Print
          </Link>
        </nav>
        <div className="flex items-center">
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

