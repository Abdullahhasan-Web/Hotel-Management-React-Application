import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { roomsData } from '../utils/dummyData';
import { useNavigate } from 'react-router-dom';
import { Check, CalendarIcon, Users, Building, CreditCard } from 'lucide-react';

export function Booking() {
  const { bookingDetails, updateBookingDetails } = useBooking();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState('');

  // Auto-select room if coming from cart with 1 room
  useState(() => {
    const defaultRoom = cartItems.find(item => item.type === 'room');
    if (defaultRoom) setSelectedRoomId(defaultRoom.id);
  }, [cartItems]);

  const handleDateChange = (e) => {
    updateBookingDetails({ [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleConfirm = () => {
    alert('Booking Confirmed! (Dummy action)');
    navigate('/');
  };

  const selectedRoom = roomsData.find(r => r.id === selectedRoomId);
  const estimatedTotal = selectedRoom ? selectedRoom.price * bookingDetails.rooms : 0;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
         className="w-full max-w-4xl bg-card border rounded-3xl shadow-lg overflow-hidden flex flex-col md:flex-row"
      >
        {/* Progress Sidebar */}
        <div className="w-full md:w-1/3 bg-secondary p-8 flex flex-col hide-scrollbar">
           <h2 className="font-serif text-3xl font-bold text-secondary-foreground mb-8">Reservation</h2>
           
           <div className="space-y-8 flex-grow">
             {[
               { num: 1, label: 'Dates & Guests', icon: CalendarIcon },
               { num: 2, label: 'Select Room', icon: Building },
               { num: 3, label: 'Confirmation', icon: CreditCard }
             ].map((s) => (
                <div key={s.num} className={`flex items-center gap-4 transition-opacity ${step >= s.num ? 'opacity-100' : 'opacity-40'}`}>
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                     ${step > s.num ? 'bg-primary border-primary text-primary-foreground' : 
                       step === s.num ? 'border-primary text-primary' : 'border-secondary-foreground text-secondary-foreground'}`}>
                      {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                   </div>
                   <div>
                     <p className={`font-medium ${step === s.num ? 'text-primary' : 'text-secondary-foreground'}`}>{s.label}</p>
                   </div>
                </div>
             ))}
           </div>
        </div>

        {/* Input Area */}
        <div className="w-full md:w-2/3 p-8 md:p-12 bg-card">
           <form onSubmit={handleNext} className="h-full flex flex-col min-h-[400px]">
             
             {step === 1 && (
               <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-grow space-y-6">
                 <h3 className="text-2xl font-serif font-bold mb-6">When will you be staying?</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Check-in Date</label>
                      <Input 
                        type="date" 
                        name="checkIn" 
                        required 
                        value={bookingDetails.checkIn || ''} 
                        onChange={handleDateChange}
                        className="h-12 border-muted"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Check-out Date</label>
                      <Input 
                        type="date" 
                        name="checkOut" 
                        required 
                        value={bookingDetails.checkOut || ''} 
                        onChange={handleDateChange}
                        className="h-12 border-muted"
                      />
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Number of Guests</label>
                      <Input 
                        type="number" 
                        min="1" 
                        required 
                        value={bookingDetails.guests} 
                        onChange={(e) => updateBookingDetails({ guests: parseInt(e.target.value) })}
                        className="h-12 border-muted"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Rooms Required</label>
                      <Input 
                        type="number" 
                        min="1" 
                        required 
                        value={bookingDetails.rooms} 
                        onChange={(e) => updateBookingDetails({ rooms: parseInt(e.target.value) })}
                        className="h-12 border-muted"
                      />
                    </div>
                 </div>
               </motion.div>
             )}

             {step === 2 && (
               <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-grow space-y-6">
                 <h3 className="text-2xl font-serif font-bold mb-6">Choose your accommodation</h3>
                 <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    {roomsData.map(room => (
                      <div 
                        key={room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`p-4 border rounded-xl flex items-center gap-4 cursor-pointer transition-all ${selectedRoomId === room.id ? 'border-primary bg-primary/5 shadow-md' : 'hover:border-primary/50'}`}
                      >
                         <img src={room.image} alt={room.name} className="w-24 h-24 object-cover rounded-lg" />
                         <div className="flex-grow">
                           <h4 className="font-semibold text-lg">{room.name}</h4>
                           <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                             <span className="flex items-center"><Users className="w-3 h-3 mr-1"/> Up to {room.capacity}</span>
                             <span>{room.size} sq.ft</span>
                           </div>
                         </div>
                         <div className="text-right">
                           <p className="font-bold text-lg">${room.price}</p>
                           <p className="text-xs text-muted-foreground">per night</p>
                         </div>
                      </div>
                    ))}
                 </div>
               </motion.div>
             )}

             {step === 3 && (
               <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-grow space-y-6">
                 <h3 className="text-2xl font-serif font-bold mb-6">Review your reservation</h3>
                 
                 <div className="bg-secondary/50 rounded-xl p-6 space-y-4">
                    <div className="flex justify-between border-b border-muted pb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Check-in</p>
                        <p className="font-medium">{bookingDetails.checkIn || 'Not selected'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Check-out</p>
                        <p className="font-medium">{bookingDetails.checkOut || 'Not selected'}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between border-b border-muted pb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Accommodation</p>
                        <p className="font-medium">{selectedRoom ? selectedRoom.name : 'Not selected'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Guests</p>
                        <p className="font-medium">{bookingDetails.guests} Guests, {bookingDetails.rooms} Room(s)</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-end pt-4">
                      <div>
                        <p className="text-lg font-bold">Total Estimated Cost</p>
                        <p className="text-xs text-muted-foreground">Includes taxes and fees</p>
                      </div>
                      <p className="text-3xl font-serif text-primary font-bold">${estimatedTotal}</p>
                    </div>
                 </div>
               </motion.div>
             )}

             <div className="mt-auto pt-8 flex justify-between">
               {step > 1 ? (
                 <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="rounded-full px-8">Back</Button>
               ) : <div></div>}
               
               {step < 3 ? (
                 <Button type="submit" disabled={step === 2 && !selectedRoomId} className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                   Continue to {step === 1 ? 'Rooms' : 'Review'}
                 </Button>
               ) : (
                 <Button type="button" onClick={handleConfirm} className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                   Confirm Reservation
                 </Button>
               )}
             </div>

           </form>
        </div>
      </motion.div>
    </div>
  );
}
