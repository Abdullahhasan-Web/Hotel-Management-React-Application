import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Users, ArrowRight, Expand } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useCart } from '../context/CartContext';
import { roomsData } from '../utils/dummyData';
import { Link } from 'react-router-dom';
import { useToast } from '../hooks/use-toast';

export function Rooms() {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [filterType, setFilterType] = useState('All');

  const filteredRooms = filterType === 'All' 
    ? roomsData 
    : roomsData.filter(room => room.category === filterType);

  const handleAddToCart = (room) => {
    addToCart(room);
    toast({
      title: "Room Added to Cart",
      description: `${room.name} has been added to your reservations.`,
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-24">
      {/* Rooms Hero */}
      <section className="relative h-[50vh] flex items-center justify-center bg-secondary">
         <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2670&auto=format&fit=crop"
            alt="Luxury Rooms"
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">Accommodations</h1>
          <p className="text-xl text-white/90 font-light max-w-2xl mx-auto">
            Discover your serene oasis with our meticulously crafted suites and rooms.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="container mx-auto px-4 py-8 sticky top-20 z-40 bg-background/90 backdrop-blur-md border-b">
        <div className="flex flex-wrap items-center justify-center gap-4">
           {['All', 'Standard', 'Deluxe', 'Suite', 'Villa'].map(type => (
             <Button
                key={type}
                variant={filterType === type ? 'default' : 'outline'}
                onClick={() => setFilterType(type)}
                className="rounded-full px-6 transition-all"
             >
               {type}
             </Button>
           ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="container mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredRooms.map((room, idx) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden border shadow-sm group flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                 <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground px-4 py-1.5 rounded-full font-semibold shadow-sm">
                  ${room.price} <span className="text-xs font-normal text-muted-foreground ml-1">/ night</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground">{room.name}</h3>
                    <p className="text-primary text-sm font-medium uppercase tracking-wider mt-1">{room.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{room.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-muted-foreground text-sm mb-6 border-y py-3">
                   <div className="flex items-center gap-2">
                     <Users className="w-4 h-4" />
                     <span>Up to {room.capacity} Guests</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <Expand className="w-4 h-4" />
                     <span>{room.size} sq.ft</span>
                   </div>
                </div>
                
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {room.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-3">
                   <Button 
                      variant="outline" 
                      onClick={() => handleAddToCart(room)}
                      className="w-full rounded-full"
                   >
                     Add to Cart
                   </Button>
                   <Link to="/booking">
                     <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                       Book Now
                     </Button>
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
