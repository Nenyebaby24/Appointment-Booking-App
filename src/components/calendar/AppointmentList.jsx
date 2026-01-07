// src/components/calendar/AppointmentList.jsx
import { useEffect, useState } from 'react';
import { slotService } from '../../services/slotService';
import { formatDateLong, formatTime } from '../../utils/dataHelpers';

export default function AppointmentList({ userId }) {
  const [myAppointments, setMyAppointments] = useState([]);

  useEffect(() => {
    const loadMyVisits = async () => {
      const data = await slotService.getPatientAppointments(userId);
      setMyAppointments(data);
    };
    loadMyVisits();
  }, [userId]);

  if (myAppointments.length === 0) return null;

  return (
    <div className="mb-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl">
      <h2 className="text-lg font-bold text-blue-900 mb-4">Your Upcoming Visits</h2>
      <div className="space-y-3">
        {myAppointments.map((appt) => (
          <div key={appt.id} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
            <div>
              <p className="font-semibold text-gray-800">
                {formatDateLong(appt.slot.start_time)}
              </p>
              <p className="text-sm text-blue-600">{formatTime(appt.slot.start_time)}</p>
            </div>
            <span className="text-xs font-bold uppercase text-green-600 bg-green-100 px-2 py-1 rounded">
              Confirmed
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}