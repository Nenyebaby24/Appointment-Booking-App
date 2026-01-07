import { supabase } from '../lib/supabase';

export const slotService = {
  async getAvailable() {
    const { data, error } = await supabase
      .from('slots')
      .select('*')
      .eq('is_booked', false)
      .order('start_time', { ascending: true });
    
    if (error) {
      console.error("Database error in getAvailable:", error);
      throw new Error("Could not load available appointments.");
    }
    return data;
  },

  async book(slotId, patientId) {
    if (!slotId || !patientId) throw new Error("Missing Slot ID or Patient ID");

    const { error: apptError } = await supabase
      .from('appointments')
      .insert([{ patient_id: patientId, slot_id: slotId }]);
    
    if (apptError) throw new Error("Booking failed. Slot might be taken.");

    const { error: slotError } = await supabase
      .from('slots')
      .update({ is_booked: true })
      .eq('id', slotId);

    if (slotError) throw new Error("We couldn't finalize the reservation.");
    return { success: true };
  },

  async getPatientAppointments(userId) {
    const { data, error } = await supabase
      .from('appointments')
      .select(`id, slot:slots (start_time, end_time)`)
      .eq('patient_id', userId);

    if (error) throw new Error("Could not load your appointments.");
    return data;
  },

  // NEW: Lazy Loading Generator
  async generateSlotsForWeek(startDate) {
    const newSlots = [];
    const daysToGenerate = 7;
    
    for (let i = 0; i < daysToGenerate; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      // Skip Weekends (0 = Sunday, 6 = Saturday)
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      const businessHours = [9, 11, 14]; // 9 AM, 11 AM, 2 PM
      
      businessHours.forEach(hour => {
        const start = new Date(date);
        start.setHours(hour, 0, 0, 0);
        
        const end = new Date(date);
        end.setHours(hour + 1, 0, 0, 0);
        
        newSlots.push({
          start_time: start.toISOString(),
          end_time: end.toISOString(),
          is_booked: false
        });
      });
    }

    const { error } = await supabase.from('slots').insert(newSlots);
    if (error) {
      console.error("Error generating slots:", error);
      throw error;
    }
    return { success: true };
  }
};