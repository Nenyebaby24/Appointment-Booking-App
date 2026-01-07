import { format } from 'date-fns';

// Turns a database timestamp into "Monday, Jan 6th"
export const formatDateLong = (dateString) => {
  return format(new Date(dateString), 'EEEE, MMM do');
};

// Turns a database timestamp into "10:00 AM"
export const formatTime = (dateString) => {
  return format(new Date(dateString), 'p');
};