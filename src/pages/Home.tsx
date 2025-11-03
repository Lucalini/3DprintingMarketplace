import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/src/assets/i-was-taking-a-look-back-at-old-destiny-concept-art-and-i-v0-v7ohtdcjiroa1.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            Destiny 3D Prints
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            Premium 3D Printed Destiny-Themed Weapons, Armor & Collectibles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                Browse Collection
              </Button>
            </Link>
            <Link to="/request">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 w-full sm:w-auto">
                Request Custom Print
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featuredProducts.map(product => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">${product.price}</span>
                  <Link to="/shop">
                    <Button>View Details</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/shop">
            <Button size="lg" variant="outline">View All Products</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">High Quality Prints</h3>
              <p className="text-muted-foreground">
                Professional-grade 3D printing with exceptional detail and finish
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Quick turnaround times to get your prints to you as soon as possible
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Custom Requests</h3>
              <p className="text-muted-foreground">
                Request any Destiny item and we'll bring it to life for you
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="relative py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/src/assets/LGJ8Hz4QRQkGaFyiXRTGJd.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="container text-center text-white px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Build Your Collection?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of Guardians who have brought their favorite Destiny items to life
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Start Shopping
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

