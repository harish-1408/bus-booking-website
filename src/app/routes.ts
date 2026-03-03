import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { SeatSelectionPage } from './pages/SeatSelectionPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { TrackPage } from './pages/TrackPage';
import { SupportPage } from './pages/SupportPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'search-results', Component: SearchResultsPage },
      { path: 'seat-selection', Component: SeatSelectionPage },
      { path: 'checkout', Component: CheckoutPage },
      { path: 'my-bookings', Component: MyBookingsPage },
      { path: 'support', Component: SupportPage },
      { path: 'support/:topic', Component: SupportPage },
      { path: 'admin', Component: AdminDashboard },
      { path: 'track/:id', Component: TrackPage },
    ],
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
]);
