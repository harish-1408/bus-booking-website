import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  userId: string;
  busId: string;
  busOperator: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  seats: string[];
  totalFare: number;
  status: 'confirmed' | 'cancelled';
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  bookingDate: string;
}

export interface Bus {
  id: string;
  operator: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  busType: string;
  price: number;
  availableSeats: number;
  rating: number;
  amenities: string[];
  totalSeats: number;
  bookedSeats: string[];
}

export interface SearchParams {
  from: string;
  to: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
  searchParams: SearchParams;
  setSearchParams: (params: SearchParams) => void;
  selectedSeats: string[];
  setSelectedSeats: (seats: string[]) => void;
  selectedBus: Bus | null;
  setSelectedBus: (bus: Bus | null) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchParams, setSearchParams] = useState<SearchParams>({
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
  });
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  // initialize dark mode from localStorage or system preference
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('darkMode');
      if (stored !== null) {
        return stored === 'true';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [language, setLanguage] = useState('en');

  // whenever darkMode changes we update the document class and persist
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const addBooking = (booking: Booking) => {
    setBookings([...bookings, booking]);
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(
      bookings.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        bookings,
        addBooking,
        cancelBooking,
        searchParams,
        setSearchParams,
        selectedSeats,
        setSelectedSeats,
        selectedBus,
        setSelectedBus,
        darkMode,
        setDarkMode,
        language,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
