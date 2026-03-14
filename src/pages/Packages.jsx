import { motion } from 'framer-motion';
import { packagesData } from '../utils/dummyData';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import { Check, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Packages() {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (pkg) => {
    addToCart({ ...pkg, type: 'package' });
    toast({
      title: "Package Added to Cart",
      description: `${pkg.name} has been added to your reservations.`,
      duration: 3000,
    });
  };

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pb-24">
       {/* Packages Hero */}
       <section className="relative h-[50vh] flex items-center justify-center bg-secondary">
         <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2670&auto=format&fit=crop"
            alt="Spa and Wellness Packages"
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">Curated Experiences</h1>
          <p className="text-xl text-white/90 font-light max-w-2xl mx-auto">
            Elevate your stay with our thoughtfully designed luxury packages tailored to your desires.
          </p>
        </div>
      </section>

       {/* Packages List */}
       <div className="container mx-auto px-4 mt-20">
         <div className="space-y-16 max-w-6xl mx-auto">
           {packagesData.map((pkg, idx) => (
             <motion.div 
               key={pkg.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-stretch bg-card border rounded-3xl overflow-hidden shadow-sm`}
             >
                <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full">
                  <img src={pkg.image} alt={pkg.name} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold">{pkg.name}</h2>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-bold text-primary">${pkg.price}</span>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <Clock className="w-4 h-4" /> {pkg.duration}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground/80">
                        <Check className="w-5 h-5 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col sm:flex-row gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => handleAddToCart(pkg)}
                      className="flex-1 h-14 rounded-full text-lg"
                    >
                      Add to Cart
                    </Button>
                    <Link to="/booking" className="flex-1">
                      <Button className="w-full h-14 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg">
                        Book Package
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
