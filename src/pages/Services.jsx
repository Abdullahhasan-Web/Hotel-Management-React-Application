import { motion } from 'framer-motion';
import { Leaf, Coffee, Dumbbell, Wine, Wifi, Car, Baby, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: 'Holistic Spa & Wellness',
    description: 'Rejuvenate your body and mind with our world-class treatments, featuring organic products and expert therapists in a serene environment.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop'
  },
  {
    icon: <Wine className="w-8 h-8" />,
    title: 'Michelin-Star Dining',
    description: 'Embark on a culinary journey with our award-winning chefs. Our restaurants offer a diverse range of international cuisines paired with vintage wines.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop'
  },
  {
    icon: <Dumbbell className="w-8 h-8" />,
    title: 'State-of-the-Art Fitness Center',
    description: 'Maintain your workout routine in our fully equipped gym, featuring the latest cardiovascular and strength-training equipment, plus personal trainers.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop'
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: 'Executive Conference Halls',
    description: 'Host your corporate events or private celebrations in our versatile meeting spaces, equipped with advanced audio-visual technology and catering services.',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=2525&auto=format&fit=crop'
  }
];

const smallServices = [
  { icon: <Car />, title: 'Airport Transfers', desc: 'Luxury chauffeur service available 24/7' },
  { icon: <Wifi />, title: 'High-Speed Wi-Fi', desc: 'Complimentary premium connectivity' },
  { icon: <Coffee />, title: 'Room Service', desc: 'Gourmet dining in the comfort of your room' },
  { icon: <Baby />, title: 'Childcare Services', desc: 'Professional babysitting and kids club' }
];

export function Services() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2650&auto=format&fit=crop"
            alt="Hotel Services"
            className="w-full h-full object-cover opacity-40 mix-blend-multiply"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary-foreground mb-6">Elevate Your Stay</h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 font-light">
            Experiencing the exceptional is an everyday occurrence at Lumière. 
            Discover the endless possibilities of our world-class amenities.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-32">
            {servicesList.map((svc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                 <div className="w-full lg:w-1/2 relative group rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                    <img src={svc.image} alt={svc.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                 </div>
                 <div className="w-full lg:w-1/2 space-y-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                      {svc.icon}
                    </div>
                    <h2 className="font-serif text-4xl font-bold">{svc.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {svc.description}
                    </p>
                    <div className="pt-4">
                      <Link to="/contact">
                        <Button variant="outline" className="rounded-full px-8 h-12 text-foreground font-medium border-foreground/20 hover:bg-foreground/5">
                          Inquire Now
                        </Button>
                      </Link>
                    </div>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Complimentary Services */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
           <div className="text-center mb-16 max-w-2xl mx-auto">
             <h2 className="font-serif text-4xl font-bold mb-4 text-secondary-foreground">Complimentary Amenities</h2>
             <p className="text-secondary-foreground/80 font-light">Every stay includes access to our standard luxury provisions.</p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {smallServices.map((svc, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ y: -5 }}
                  className="bg-card p-8 rounded-2xl border text-center flex flex-col items-center"
                >
                  <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center text-primary mb-6">
                    {svc.icon}
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground">{svc.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
