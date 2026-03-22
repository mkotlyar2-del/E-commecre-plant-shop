import { useState } from 'react';
import { Link } from 'react-router';
import { Plant } from '../data/plants';
import { Button } from './ui/button';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  plant: Plant;
}

export function ProductCard({ plant }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(plant);
  };

  return (
    <Link to={`/product/${plant.id}`}>
      <div 
        className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="aspect-square overflow-hidden bg-[#F5F3F0]">
          <img 
            src={plant.image} 
            alt={plant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        
        <div className="p-4">
          <h3 className="text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            {plant.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-2 italic">{plant.scientificName}</p>
          <p className="text-foreground">${plant.price.toFixed(2)}</p>
        </div>

        {/* Quick Add Button */}
        <div 
          className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Button 
            className="w-full bg-primary hover:bg-primary/90"
            onClick={handleQuickAdd}
          >
            Quick Add
          </Button>
        </div>
      </div>
    </Link>
  );
}
