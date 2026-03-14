import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { Button } from '../components/ui/button';

const galleryImages = [
  { id: 1, category: 'Rooms', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2670&auto=format&fit=crop' },
  { id: 2, category: 'Exterior', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RXh0ZXJpb3J8ZW58MHx8MHx8fDA%3D' },
  { id: 3, category: 'Restaurant', url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop' },
  { id: 4, category: 'Spa', url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2670&auto=format&fit=crop' },
  { id: 5, category: 'Rooms', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2670&auto=format&fit=crop' },
  { id: 6, category: 'Events', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2669&auto=format&fit=crop' },
  { id: 7, category: 'Exterior', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2680&auto=format&fit=crop' },
  { id: 8, category: 'Restaurant', url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2670&auto=format&fit=crop' },
  { id: 9, category: 'Spa', url: 'https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFNwYXxlbnwwfHwwfHx8MA%3D%3D' }
];

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', 'Rooms', 'Restaurant', 'Spa', 'Events', 'Exterior'];
  const filteredImages = filter === 'All' ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <div className="min-h-screen bg-background py-16 px-4 pb-24">
      <div className="container mx-auto">
         <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">Our Gallery</h1>
          <p className="text-lg text-muted-foreground font-light">
            A visual journey through the exquisite spaces, luxurious amenities, and unforgettable experiences that define Lumière.
          </p>
         </div>

         {/* Filter Navigation */}
         <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
           {categories.map(cat => (
             <Button
               key={cat}
               variant={filter === cat ? 'default' : 'outline'}
               onClick={() => setFilter(cat)}
               className="rounded-full px-6 transition-all"
             >
               {cat}
             </Button>
           ))}
         </div>

         {/* Masonry / Grid */}
         <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
           <AnimatePresence>
             {filteredImages.map((img) => (
               <motion.div
                 layout
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 transition={{ duration: 0.4 }}
                 key={img.id}
                 className="relative group rounded-2xl overflow-hidden cursor-pointer aspect-square"
                 onClick={() => setLightboxImage(img.url)}
               >
                 <img src={img.url} alt={img.category} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize2 className="text-white w-8 h-8" />
                 </div>
                 <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider hidden group-hover:block fade-in">
                    {img.category}
                 </div>
               </motion.div>
             ))}
           </AnimatePresence>
         </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-6 right-6 text-white hover:bg-white/20 rounded-full"
              onClick={(e) => { e.stopPropagation(); setLightboxImage(null); }}
            >
              <X className="w-8 h-8" />
            </Button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImage} 
              alt="Fullscreen" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
