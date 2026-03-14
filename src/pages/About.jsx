import { motion } from 'framer-motion';
import { Award, Target, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="min-h-screen bg-background pb-24">
       {/* Hero Split Layout */}
       <section className="flex flex-col lg:flex-row min-h-[80vh]">
          <div className="w-full lg:w-1/2 bg-secondary p-12 md:p-24 flex flex-col justify-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="text-primary font-semibold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-secondary-foreground mb-8 leading-tight">
                 A Legacy of Exquisite Hospitality
              </h1>
              <p className="text-lg text-secondary-foreground/80 leading-relaxed mb-10 max-w-xl">
                 Founded in 1995, Lumière Hotels & Resorts began with a singular vision: to redefine luxury travel by combining architectural brilliance with deeply personalized service. Over two decades later, we continue to set the standard for modern elegance.
              </p>
              <Link to="/rooms">
                 <Button className="rounded-full h-14 px-10 text-lg bg-primary text-primary-foreground hover:bg-primary/90">
                   Experience Lumière
                 </Button>
              </Link>
            </motion.div>
          </div>
          <div className="w-full lg:w-1/2 relative min-h-[50vh]">
            <img src="https://images.unsplash.com/photo-1719817846741-c33899475d10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SG90ZWwlMjBMb2JieSUyMEV4dGVyaW9yfGVufDB8fDB8fHww" alt="Hotel Lobby Exterior" className="absolute inset-0 w-full h-full object-cover" />
          </div>
       </section>

       {/* Values Section */}
       <section className="py-24">
         <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-6 flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Target className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide an unparalleled sanctuary of comfort and sophistication, ensuring every guest feels valued, inspired, and completely at ease.
                </p>
              </div>
              <div className="space-y-6 flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Heart className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold">Our Philosophy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We believe true luxury lies in anticipation. Our intuitive service is designed to fulfill your needs before you even realize you have them.
                </p>
              </div>
              <div className="space-y-6 flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Award className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold">Commitment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From sustainable practices to community engagement, we are dedicated to leaving a positive footprint while delivering five-star excellence.
                </p>
              </div>
            </div>
         </div>
       </section>

       {/* Team Section */}
       <section className="py-24 bg-secondary text-secondary-foreground">
         <div className="container mx-auto px-4 max-w-6xl">
           <div className="text-center mb-16 max-w-2xl mx-auto">
             <h2 className="font-serif text-4xl font-bold mb-4">Leadership Team</h2>
             <p className="text-secondary-foreground/80 font-light text-lg">
               The visionaries behind our unparalleled guest experiences.
             </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { name: 'Eleanor Vance', role: 'Managing Director', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop' },
               { name: 'Marcus Thorne', role: 'Executive Chef', img: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=2568&auto=format&fit=crop' },
               { name: 'Sophia Lin', role: 'Head of Guest Relations', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2561&auto=format&fit=crop' }
             ].map((person, i) => (
                <motion.div key={i} whileHover={{ y: -10 }} className="group">
                  <div className="relative h-[400px] rounded-2xl overflow-hidden mb-6">
                    <img src={person.img} alt={person.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold">{person.name}</h4>
                  <p className="text-primary font-medium tracking-wide mt-1">{person.role}</p>
                </motion.div>
             ))}
           </div>
         </div>
       </section>
    </div>
  );
}
