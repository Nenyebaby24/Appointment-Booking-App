import { useState, useEffect } from 'react';
import { slotService } from '../services/slotService';

export function useSlots() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSlots = async () => {
    try {
      setLoading(true);
      let data = await slotService.getAvailable(); 

      // LAZY LOADING LOGIC
      // If no slots exist, generate for the next 7 days starting tomorrow
      if (data && data.length === 0) {
        console.log("No slots found, generating new ones...");
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        await slotService.generateSlotsForWeek(tomorrow);
        
        // Fetch again after generation
        data = await slotService.getAvailable();
      }

      setSlots(data);
    } catch (err) {
      console.error("Failed to load slots:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const bookSlot = async (slotId, userId) => {
    try {
      await slotService.book(slotId, userId); 
      await fetchSlots(); 
      return { success: true };
    } catch (err) {
      console.error("Booking error:", err.message);
      return { success: false, error: err };
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  return { slots, loading, bookSlot, refresh: fetchSlots };
}