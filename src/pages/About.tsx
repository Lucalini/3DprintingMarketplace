import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="container py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">About Us</h1>
        
        <div 
          className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden mb-8"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/src/assets/destiny-2-concept-art-jeremy-fenske-03.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div className="prose prose-lg max-w-none">
          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Welcome to Destiny 3D Prints, where passion for Destiny meets the art of 3D printing. 
                As dedicated Guardians ourselves, we understand the desire to bring the incredible weapons, 
                armor, and artifacts from the Destiny universe into the real world.
              </p>
              <p className="text-muted-foreground mb-4">
                Founded in 2024, our mission is to create high-quality, detailed replicas of your favorite 
                Destiny items. Each piece is carefully crafted using state-of-the-art 3D printing technology 
                and finished by hand to ensure museum-quality results.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Our Process</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">1. Design & Modeling</h3>
                  <p className="text-muted-foreground">
                    We use accurate 3D models and reference materials from the game to ensure 
                    authenticity in every detail.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2. Premium Printing</h3>
                  <p className="text-muted-foreground">
                    Using professional-grade 3D printers, we produce each piece with precision 
                    and attention to detail.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">3. Hand Finishing</h3>
                  <p className="text-muted-foreground">
                    Every item is carefully sanded, primed, and painted to achieve a 
                    screen-accurate finish.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">4. Quality Control</h3>
                  <p className="text-muted-foreground">
                    Before shipping, each piece undergoes rigorous quality checks to ensure 
                    it meets our high standards.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Authenticity</h3>
                  <p className="text-muted-foreground">
                    Game-accurate designs that capture every detail
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Quality</h3>
                  <p className="text-muted-foreground">
                    Premium materials and professional finishing
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Fast Shipping</h3>
                  <p className="text-muted-foreground">
                    Quick turnaround and secure packaging
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Support</h3>
                  <p className="text-muted-foreground">
                    Dedicated customer service from fellow Guardians
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Custom Orders</h2>
              <p className="text-muted-foreground mb-4">
                Don't see what you're looking for? We accept custom requests for any Destiny item. 
                Whether it's an exotic weapon, legendary armor piece, or unique collectible, we can 
                bring it to life.
              </p>
              <p className="text-muted-foreground">
                Visit our Request Print page to submit your custom order, and we'll work with you 
                to create the perfect piece for your collection.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;

