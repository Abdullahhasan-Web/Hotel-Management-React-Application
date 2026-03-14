import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, CheckCircle2 } from 'lucide-react';

export function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://plus.unsplash.com/premium_photo-1661963123153-5471a95b7042?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8THV4dXJ5JTIwSG90ZWwlMjBFeHRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D"
            alt="Luxury Hotel Exterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center text-white flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl space-y-6"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight">
              Experience the Art of <span className="text-primary italic">Hospitality</span>
            </h1>
            <p className="text-lg md:text-xl font-light text-white/90 max-w-2xl mx-auto">
              Welcome to Lumière, where luxury meets tranquility. Discover
              unparalleled comfort, exquisite dining, and world-class service.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Link to="/booking">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 rounded-full h-14">
                  Book Your Stay
                </Button>
              </Link>
              <Link to="/rooms">
                <Button size="lg" variant="outline" className="text-primary-foreground border-white hover:bg-white/20 text-lg px-8 rounded-full h-14 bg-transparent backdrop-blur-sm">
                  Explore Rooms
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">Signature Accommodations</h2>
            <p className="text-muted-foreground text-lg">
              Designed for the modern traveler, our rooms offer a perfect blend of
              comfort, elegance, and cutting-edge technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dummy Room 1 */}
            <motion.div whileHover={{ y: -10 }} className="group rounded-2xl overflow-hidden border bg-card">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2670&auto=format&fit=crop" alt="Deluxe Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  $250/night
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-serif text-2xl font-semibold">Deluxe Ocean View</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  Wake up to stunning ocean views in this spacious room featuring a king-size bed and a private balcony.
                </p>
                <Link to="/booking">
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Book Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Dummy Room 2 */}
            <motion.div whileHover={{ y: -10 }} className="group rounded-2xl overflow-hidden border bg-card">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2670&auto=format&fit=crop" alt="Executive Suite" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  $450/night
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-serif text-2xl font-semibold">Executive Suite</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">5.0</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  A luxurious suite with a separate living area, offering ultimate privacy and exquisite amenities.
                </p>
                <Link to="/booking">
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Book Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>

             {/* Dummy Room 3 */}
             <motion.div whileHover={{ y: -10 }} className="group rounded-2xl overflow-hidden border bg-card">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2670&auto=format&fit=crop" alt="Presidential Villa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  $850/night
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-serif text-2xl font-semibold">Presidential Villa</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">5.0</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  Our most exclusive offering featuring a private pool, dedicated butler service, and panoramic views.
                </p>
                <Link to="/booking">
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Book Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/rooms">
              <Button variant="link" className="text-primary text-lg">
                View All Rooms <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-6 text-secondary-foreground">Beyond Accommodation</h2>
              <p className="text-lg text-secondary-foreground/80 mb-8 leading-relaxed">
                We believe a truly unforgettable stay requires more than just a beautiful room. Our comprehensive range of world-class facilities and tailored services ensure every aspect of your visit is flawless.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Award-winning Michelin-star restaurant',
                  'Holistic wellness spa and infinity pool',
                  '24/7 dedicated concierge service',
                  'State-of-the-art fitness center'
                ].map((service, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-secondary-foreground/90">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 rounded-full">
                  Explore Services
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop" alt="Spa Service" className="rounded-2xl h-64 object-cover w-full mt-8" />
               <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop" alt="Restaurant Service" className="rounded-2xl h-80 object-cover w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-16 text-foreground">Guest Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="bg-card p-8 rounded-2xl border flex flex-col items-center shadow-sm">
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-muted-foreground italic mb-6">
                  "An absolutely exquisite experience. The attention to detail and level of personalised service was beyond our expectations. We will certainly be returning."
                </p>
                <div className="mt-auto">
                  <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-3">
                     <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="Guest" />
                  </div>
                  <h4 className="font-semibold">Sarah Jenkins</h4>
                  <p className="text-sm text-muted-foreground">Stayed in Executive Suite</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Link to="/testimonials">
             <Button variant="outline" className="mt-12 text-foreground font-medium rounded-full px-8 bg-transparent border-foreground/20 hover:bg-foreground/5 h-12">
               Read All Reviews
             </Button>
          </Link>
        </div>
      </section>

      {/* CTA / Newsletter Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-lg font-light text-primary-foreground/90 mb-10">
            Join our exclusive mailing list to receive privileged access to unique offers, 
            upcoming events, and news from Lumière.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="h-14 sm:w-96 rounded-full px-6 bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition-all font-light"
              required
            />
            <Button className="h-14 px-8 rounded-full bg-primary-foreground text-primary hover:bg-white font-semibold text-lg">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
