import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';

export function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. Our team will get back to you shortly.",
      duration: 5000,
    });
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      
      {/* Contact Header */}
      <section className="bg-secondary py-24 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
           <h1 className="font-serif text-5xl md:text-6xl font-bold text-secondary-foreground mb-6">Contact Us</h1>
           <p className="text-xl text-secondary-foreground/80 font-light max-w-2xl mx-auto">
             Whether you're planning a stay, organizing an event, or simply have a question, our dedicated team is at your service 24/7.
           </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 mt-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
           
           {/* Form Area */}
           <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-card p-8 md:p-12 rounded-3xl border shadow-sm">
             <h3 className="font-serif text-3xl font-bold mb-8 text-foreground">Send a Message</h3>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">First Name</label>
                    <Input required placeholder="John" className="h-12 bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Last Name</label>
                    <Input required placeholder="Doe" className="h-12 bg-background" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <Input type="email" required placeholder="john@example.com" className="h-12 bg-background" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <Input required placeholder="How can we help?" className="h-12 bg-background" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <Textarea required placeholder="Tell us more about your inquiry..." className="min-h-[150px] bg-background resize-none" />
                </div>

                <Button type="submit" className="w-full h-14 rounded-full text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                   Send Inquiry <Send className="w-5 h-5 ml-2" />
                </Button>
             </form>
           </motion.div>

           {/* Info Area */}
           <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="space-y-12">
              
              {/* Dummy Map */}
              <div className="w-full h-[300px] bg-secondary rounded-3xl overflow-hidden border">
                 <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" alt="Map View" className="w-full h-full object-cover" />
              </div>

              <div className="space-y-8">
                 <h3 className="font-serif text-3xl font-bold text-foreground">Information</h3>
                 
                 <div className="flex items-start gap-6 group">
                   <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                     <MapPin className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg mb-1">Location</h4>
                     <p className="text-muted-foreground leading-relaxed">
                       123 Luxury Avenue<br/>
                       Beverly Hills, CA 90210<br/>
                       United States
                     </p>
                   </div>
                 </div>

                 <div className="flex items-start gap-6 group">
                   <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                     <Phone className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg mb-1">Phone</h4>
                     <p className="text-muted-foreground leading-relaxed">
                       Reservations: +1 (555) 123-4567<br/>
                       Concierge: +1 (555) 123-4568
                     </p>
                   </div>
                 </div>

                 <div className="flex items-start gap-6 group">
                   <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                     <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg mb-1">Email</h4>
                     <p className="text-muted-foreground leading-relaxed">
                       reservations@lumiere.com<br/>
                       concierge@lumiere.com
                     </p>
                   </div>
                 </div>
              </div>

           </motion.div>
        </div>
      </section>

    </div>
  );
}
