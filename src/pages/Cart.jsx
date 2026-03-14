import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-background">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">Your stay consists of nothing yet.</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Explore our luxurious rooms and exclusive packages to curate your perfect getaway.
          </p>
          <div className="flex gap-4 justify-center">
             <Link to="/rooms">
               <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">Explore Rooms</Button>
             </Link>
             <Link to="/packages">
               <Button variant="outline" className="rounded-full px-8">View Packages</Button>
             </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-foreground">Your Reservations</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 space-y-6">
            {cartItems.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col sm:flex-row gap-6 p-6 bg-card border rounded-2xl shadow-sm relative group"
              >
                <img src={item.image} alt={item.name} className="w-full sm:w-40 h-32 sm:h-40 object-cover rounded-xl" />
                <div className="flex-grow flex flex-col justify-between">
                   <div className="flex justify-between items-start">
                     <div>
                       <div className="flex items-center gap-2 mb-1">
                         <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">{item.type}</span>
                         {item.category && <span className="text-xs text-muted-foreground">{item.category}</span>}
                       </div>
                       <h3 className="text-2xl font-serif font-bold text-foreground">{item.name}</h3>
                     </div>
                     <span className="text-xl font-bold text-primary">${item.price}</span>
                   </div>
                   
                   <p className="text-sm text-muted-foreground line-clamp-2 my-2">{item.description}</p>
                   
                   <div className="flex justify-between items-center mt-auto">
                     <div className="flex items-center gap-4 bg-secondary rounded-full p-1 border">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full hover:bg-background"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-4 text-center font-medium">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full hover:bg-background"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                     </div>
                     
                     <Button 
                       variant="ghost" 
                       size="icon"
                       onClick={() => removeFromCart(item.id)}
                       className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
                     >
                        <Trash2 className="w-5 h-5" />
                     </Button>
                   </div>
                </div>
              </motion.div>
            ))}
            
            <div className="flex justify-end pt-4">
               <Button variant="ghost" onClick={clearCart} className="text-muted-foreground hover:text-destructive">
                 Clear Cart
               </Button>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="w-full lg:w-1/3">
             <div className="bg-secondary/50 p-8 rounded-3xl border sticky top-28">
               <h3 className="font-serif text-2xl font-bold mb-6 text-foreground">Summary</h3>
               
               <div className="space-y-4 mb-6">
                 {cartItems.map(item => (
                   <div key={`summary-${item.id}`} className="flex justify-between text-sm">
                     <span className="text-secondary-foreground/80">{item.name} x {item.quantity}</span>
                     <span className="font-medium">${item.price * item.quantity}</span>
                   </div>
                 ))}
               </div>
               
               <div className="border-t border-muted-foreground/20 pt-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-secondary-foreground">Total</span>
                    <span className="font-serif text-3xl font-bold text-primary">${cartTotal}</span>
                  </div>
                  <p className="text-xs text-muted-foreground text-right mt-1">Taxes to be calculated at checkout</p>
               </div>
               
               <Link to="/booking">
                 <Button className="w-full rounded-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground group">
                   Proceed to Booking <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                 </Button>
               </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
