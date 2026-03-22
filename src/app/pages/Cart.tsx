import { Link } from 'react-router';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your cart is empty
          </h2>
          <p className="text-muted-foreground mb-8">
            Start adding some beautiful plants to your collection!
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Shop Plants
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div 
                key={item.plant.id} 
                className="bg-white rounded-lg p-4 shadow-sm flex gap-4"
              >
                <img 
                  src={item.plant.image} 
                  alt={item.plant.name}
                  className="w-24 h-24 object-cover rounded-lg bg-[#F5F3F0]"
                />
                
                <div className="flex-1">
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {item.plant.name}
                  </h3>
                  <p className="text-sm text-muted-foreground italic mb-2">
                    {item.plant.scientificName}
                  </p>
                  <p className="text-foreground">${item.plant.price.toFixed(2)}</p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.plant.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                  <div className="flex items-center border border-border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.plant.id, item.quantity - 1)}
                      className="hover:bg-muted h-8 w-8"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="px-4 text-sm">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.plant.id, item.quantity + 1)}
                      className="hover:bg-muted h-8 w-8"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Order Summary
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {totalPrice >= 50 ? 'Free' : '$5.99'}
                  </span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-lg">
                  <span>Total</span>
                  <span className="text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                    ${(totalPrice >= 50 ? totalPrice : totalPrice + 5.99).toFixed(2)}
                  </span>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 mb-4"
              >
                Proceed to Checkout
              </Button>

              <Link to="/shop">
                <Button variant="outline" size="lg" className="w-full">
                  Continue Shopping
                </Button>
              </Link>

              {totalPrice < 50 && (
                <p className="text-sm text-muted-foreground text-center mt-4">
                  Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
