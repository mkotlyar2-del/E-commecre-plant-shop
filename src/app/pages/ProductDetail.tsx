import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { plants } from '../data/plants';
import { Button } from '../components/ui/button';
import { useCart } from '../contexts/CartContext';
import { Droplet, Sun, Wind, Minus, Plus, ArrowLeft } from 'lucide-react';

export function ProductDetail() {
  const { id } = useParams();
  const plant = plants.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Plant not found</h2>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(plant, quantity);
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Image */}
          <div className="bg-[#F5F3F0] rounded-lg overflow-hidden">
            <img 
              src={plant.image} 
              alt={plant.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                {plant.name}
              </h1>
              <p className="text-muted-foreground italic mb-4">{plant.scientificName}</p>
              <p className="text-3xl text-primary">${plant.price.toFixed(2)}</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                About This Plant
              </h3>
              <p className="text-foreground leading-relaxed">
                {plant.description}
              </p>
            </div>

            {/* Care Instructions */}
            <div>
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Care Instructions
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-[#A2D2FF]/10 rounded-lg border border-[#A2D2FF]/30">
                  <div className="bg-[#A2D2FF] p-2 rounded-full">
                    <Droplet className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Water</p>
                    <p className="text-foreground">{plant.careInstructions.water}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#FDB750]/10 rounded-lg border border-[#FDB750]/30">
                  <div className="bg-[#FDB750] p-2 rounded-full">
                    <Sun className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Light</p>
                    <p className="text-foreground">{plant.careInstructions.light}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-[#8D6E63]/10 rounded-lg border border-[#8D6E63]/30">
                  <div className="bg-[#8D6E63] p-2 rounded-full">
                    <Wind className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Humidity</p>
                    <p className="text-foreground">{plant.careInstructions.humidity}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <label className="block mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={decrementQuantity}
                    className="hover:bg-muted"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-6 text-lg">{quantity}</span>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={incrementQuantity}
                    className="hover:bg-muted"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button 
              size="lg" 
              className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>

            {/* Additional Info */}
            <div className="pt-6 border-t border-border space-y-2 text-sm text-muted-foreground">
              <p>✓ Free shipping on orders over $50</p>
              <p>✓ 30-day plant guarantee</p>
              <p>✓ Includes care instructions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
