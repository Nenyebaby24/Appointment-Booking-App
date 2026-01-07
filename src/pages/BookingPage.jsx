import { useState } from 'react'; // Add useState
import MainLayout from '../layouts/MainLayout';
import CalendarView from '../components/calendar/calendarView';
import AppointmentList from '../components/calendar/AppointmentList';
import { useAuth } from '../contexts/AuthContext';

export default function BookingPage() {
  const { user } = useAuth();
  // Create a state to trigger refreshes
  const [refreshKey, setRefreshKey] = useState(0);

  const handleBookingSuccess = () => {
    // Incrementing this will force AppointmentList to reload
    setRefreshKey(prev => prev + 1);
  };

  return (
    <MainLayout>
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Book Your Visit
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Select an available time slot below to secure your appointment.
        </p>
        <div className="mt-4 h-1 w-20 bg-blue-600 rounded"></div>
      </header>

      {user && (
        <section className="mb-10">
          {/* Passing the refreshKey here forces a re-render when it changes */}
          <AppointmentList key={refreshKey} userId={user.id} />
        </section>
      )}

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2 md:p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 px-4">Available Slots</h2>
        {/* Pass the function to CalendarView */}
        <CalendarView onBookingSuccess={handleBookingSuccess} />
      </section>
    </MainLayout>
  );
}