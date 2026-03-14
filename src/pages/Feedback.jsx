import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquareQuote } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

export function Feedback() {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submittedFeedback, setSubmittedFeedback] = useState([]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a star rating before submitting.",
        variant: "destructive"
      });
      return;
    }

    const formData = new FormData(e.target);
    const newFeedback = {
      id: Date.now(),
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      rating: rating,
      date: new Date().toLocaleDateString()
    };

    setSubmittedFeedback([newFeedback, ...submittedFeedback]);
    
    toast({
      title: "Feedback Submitted",
      description: "Thank you for sharing your thoughts with us.",
      duration: 3000,
    });
    
    e.target.reset();
    setRating(0);
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="container mx-auto max-w-5xl">

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="font-serif text-5xl font-bold mb-4 text-foreground">Guest Feedback</h1>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
             Your insights shape our future. Tell us exactly how we did during your latest stay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Form */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
             className="lg:col-span-3 bg-card p-8 md:p-12 rounded-3xl border shadow-sm h-fit"
          >
             <h3 className="font-serif text-3xl font-bold border-b pb-6 mb-8 text-foreground">Share Your Experience</h3>
             
             <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-3">
                   <label className="text-sm font-medium text-foreground block">How would you rate your stay?</label>
                   <div className="flex gap-2">
                     {[1, 2, 3, 4, 5].map((star) => (
                       <Star 
                         key={star}
                         className={`w-10 h-10 cursor-pointer transition-colors ${
                           (hoverRating || rating) >= star ? 'text-primary fill-current' : 'text-muted-foreground/30'
                         }`}
                         onMouseEnter={() => setHoverRating(star)}
                         onMouseLeave={() => setHoverRating(0)}
                         onClick={() => setRating(star)}
                       />
                     ))}
                   </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <Input name="name" required placeholder="John Doe" className="h-14 bg-background border-muted" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input type="email" name="email" required placeholder="john@example.com" className="h-14 bg-background border-muted" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Your Message</label>
                  <Textarea 
                    name="message" 
                    required 
                    placeholder="Tell us what you loved or how we can improve..." 
                    className="min-h-[160px] bg-background border-muted resize-none text-base p-4" 
                  />
                </div>

                <Button type="submit" className="w-full h-14 rounded-full text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mt-4">
                   Submit Feedback
                </Button>
             </form>
          </motion.div>

          {/* Display Card Stack */}
          <motion.div 
             initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
             className="lg:col-span-2 space-y-6"
          >
             <div className="flex items-center gap-3 mb-8">
               <MessageSquareQuote className="w-8 h-8 text-primary" />
               <h3 className="font-serif text-2xl font-bold">Recent Submissions</h3>
             </div>

             <AnimatePresence>
               {submittedFeedback.length === 0 ? (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-secondary/50 border rounded-2xl p-8 text-center border-dashed">
                   <p className="text-muted-foreground italic">No feedback submitted yet. Be the first to share your experience!</p>
                 </motion.div>
               ) : (
                 submittedFeedback.map((fb, idx) => (
                   <motion.div 
                     key={fb.id}
                     initial={{ opacity: 0, height: 0, y: -20 }}
                     animate={{ opacity: 1, height: 'auto', y: 0 }}
                     className="bg-card p-6 rounded-2xl border shadow-sm mb-4"
                   >
                     <div className="flex justify-between items-start mb-3">
                       <h4 className="font-bold text-lg">{fb.name}</h4>
                       <div className="flex text-primary">
                         {[...Array(5)].map((_, i) => (
                           <Star key={i} className={`w-3.5 h-3.5 ${i < fb.rating ? 'fill-current' : 'text-muted-foreground/20'}`} />
                         ))}
                       </div>
                     </div>
                     <p className="text-muted-foreground text-sm italic mb-4">"{fb.message}"</p>
                     <p className="text-xs text-muted-foreground/60 font-medium">{fb.date}</p>
                   </motion.div>
                 ))
               )}
             </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
