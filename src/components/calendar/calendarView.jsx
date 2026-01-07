import { useSlots } from '../../hooks/useSlots';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../ui/Button'; 
import { formatDateLong, formatTime } from '../../utils/dataHelpers';

// FIX: Added { onBookingSuccess } inside the parentheses to receive the prop
export default function CalendarView({ onBookingSuccess }) { 
  const { slots, loading, bookSlot } = useSlots();
  const { user } = useAuth();

  const handleBooking = async (id) => {
    const { success, error } = await bookSlot(id, user.id);
    if (success) {
      alert("Appointment successfully booked!");
      // This will now work because 'onBookingSuccess' is defined above
      if (onBookingSuccess) onBookingSuccess(); 
    } else {
      alert("Error: " + (error?.message || "Could not book appointment"));
    }
  };

  if (loading) return (
    <div className="flex justify-center p-10">
      <p className="text-gray-500 animate-pulse">Loading available appointments...</p>
    </div>
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {slots.length > 0 ? (
        slots.map(slot => (
          <div 
            key={slot.id} 
            className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                {formatDateLong(slot.start_time)}
              </p>
              <p className="text-2xl font-bold text-blue-900">
                {formatTime(slot.start_time)}
              </p>
            </div>

            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => handleBooking(slot.id)}
            >
              Select Time
            </Button>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center p-10 bg-gray-100 rounded-lg">
          <p className="text-gray-600">No available slots for the selected dates.</p>
        </div>
      )}
    </div>
  );
}