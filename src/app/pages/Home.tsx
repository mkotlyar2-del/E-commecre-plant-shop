import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { plants } from '../data/plants';

export function Home() {
  const featuredPlants = plants.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1759722668087-efcc63c91ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlnaHQlMjBsaXZpbmclMjByb29tJTIwaW5kb29yJTIwcGxhbnRzJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NDIxNDcwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      >
        <div className="text-center text-white z-10 px-4">
          <h1 className="text-5xl md:text-6xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Bring Nature Indoors
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Shop our collection of easy-care houseplants
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              Shop the Collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Featured Plants
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our most popular houseplants
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredPlants.map(plant => (
            <ProductCard key={plant.id} plant={plant} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/shop">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View All Plants
            </Button>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-[#F5F3F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-primary text-4xl mb-4">🌱</div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Easy Care
              </h3>
              <p className="text-muted-foreground">
                All our plants come with detailed care instructions for success
              </p>
            </div>
            <div>
              <div className="text-primary text-4xl mb-4">🚚</div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Free Shipping
              </h3>
              <p className="text-muted-foreground">
                Enjoy free shipping on orders over $50
              </p>
            </div>
            <div>
              <div className="text-primary text-4xl mb-4">💚</div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Plant Guarantee
              </h3>
              <p className="text-muted-foreground">
                30-day guarantee on all plants for your peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
