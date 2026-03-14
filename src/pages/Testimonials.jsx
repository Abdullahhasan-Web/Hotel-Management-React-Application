import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const testimonialsData = [
  {
    id: 1,
    name: 'Eleanor Roosevelt',
    role: 'Frequent Traveler',
    text: 'A truly unparalleled experience. The staff anticipated my every need before I even realized I had them. The signature restaurant is a culinary revelation.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'James Sterling',
    role: 'Business Executive',
    text: 'For someone who spends half the year in hotels, Lumière stands head and shoulders above the rest. The seamless blend of luxury and functional workspaces is perfect.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Sophia & Mark',
    role: 'Honeymooners',
    text: 'We spent our honeymoon here and it was nothing short of magical. From the couple\'s spa day to the private beachfront dinner, every detail was flawlessly executed.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1590086782792-42dd2350140d?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Isabella Fontaine',
    role: 'Fashion Designer',
    text: 'The aesthetic of the hotel is exquisite. It feels like stepping into a perfectly curated art gallery where you can also sleep in the most comfortable bed imaginable.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2676&auto=format&fit=crop'
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <div className="min-h-screen bg-background pb-24 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-96 bg-secondary/50 -z-10 rounded-b-[100px]"></div>

      <div className="container mx-auto px-4 mt-20 max-w-5xl text-center">
         <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">Guest Stories</h1>
         <p className="text-lg text-muted-foreground font-light mb-16 max-w-2xl mx-auto">
           Don't just take our word for it. Read about the extraordinary experiences of guests who chose Lumière for their stay.
         </p>

         {/* Carousel */}
         <div className="relative bg-card rounded-[2.5rem] p-8 md:p-16 border shadow-2xl overflow-hidden min-h-[400px] flex items-center justify-center">
           
           <Quote className="absolute top-8 left-8 w-24 h-24 text-primary/10 -rotate-6" />

           <AnimatePresence mode="wait">
             <motion.div
               key={currentIndex}
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -50 }}
               transition={{ duration: 0.5, ease: "easeInOut" }}
               className="flex flex-col items-center z-10 w-full"
             >
               <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-background shadow-lg">
                 <img src={testimonialsData[currentIndex].image} alt={testimonialsData[currentIndex].name} className="w-full h-full object-cover" />
               </div>
               
               <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(testimonialsData[currentIndex].rating) ? 'fill-current' : ''}`} />
                  ))}
               </div>

               <p className="text-xl md:text-2xl font-serif italic text-foreground leading-relaxed max-w-3xl mb-8 mix-blend-difference">
                 "{testimonialsData[currentIndex].text}"
               </p>

               <div>
                 <h4 className="font-bold text-lg">{testimonialsData[currentIndex].name}</h4>
                 <p className="text-sm text-primary font-medium tracking-wide uppercase">{testimonialsData[currentIndex].role}</p>
               </div>
             </motion.div>
           </AnimatePresence>

           {/* Controls */}
           <div className="absolute inset-y-0 left-4 md:left-8 flex items-center justify-center z-20">
             <Button variant="ghost" size="icon" onClick={handlePrev} className="h-12 w-12 rounded-full bg-background/50 backdrop-blur border text-foreground hover:bg-white hover:text-black hover:scale-110 transition-all">
               <ChevronLeft className="w-6 h-6" />
             </Button>
           </div>
           
           <div className="absolute inset-y-0 right-4 md:right-8 flex items-center justify-center z-20">
             <Button variant="ghost" size="icon" onClick={handleNext} className="h-12 w-12 rounded-full bg-background/50 backdrop-blur border text-foreground hover:bg-white hover:text-black hover:scale-110 transition-all">
               <ChevronRight className="w-6 h-6" />
             </Button>
           </div>
         </div>

         {/* Indicators */}
         <div className="flex justify-center gap-3 mt-8">
           {testimonialsData.map((_, idx) => (
             <button
               key={idx}
               onClick={() => setCurrentIndex(idx)}
               className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-primary w-8' : 'bg-muted hover:bg-primary/50'}`}
             />
           ))}
         </div>

         <div className="mt-16 border-t pt-12 text-center max-w-2xl mx-auto">
           <h3 className="text-2xl font-serif font-bold mb-4">Have you stayed with us?</h3>
           <p className="text-muted-foreground mb-8">We profoundly value guest feedback as it helps us continually refine our art of hospitality.</p>
           <Link to="/feedback">
             <Button className="rounded-full px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-lg">
               Share Your Experience
             </Button>
           </Link>
         </div>

      </div>
    </div>
  );
}
