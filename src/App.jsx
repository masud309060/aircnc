import { lazy, Suspense, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from 'react-router-dom';
import Home from './components/Home/Home';
import PrivateRoute from './components/Login/PrivateRoute';
import Footer from './components/Footer/Footer';
import { authStateChange } from './redux/Actions/authenticationActions';

const Hotels = lazy(() => import('./components/Hotels/Hotels'));
const Apartment = lazy(() => import('./components/Apartment/Apartment'));
const Login = lazy(() => import('./components/Login/Login'));
const OrderProcess = lazy(() => import('./components/OrderProcess/OrderProcess'));
const Bookings = lazy(() => import('./components/Bookings/Bookings'));

const RouteFallback = () => (
  <div className="container py-5">
    <div className="skeleton-card mb-3" style={{ height: '48px', width: '40%' }} />
    <div className="skeleton-card" style={{ height: '260px' }} />
  </div>
);

const NotFound = () => (
  <div className="container py-5 text-center">
    <h1 className="text-gradiant display-4 fw-bold">404</h1>
    <p className="text-secondary mb-4">
      The page you&apos;re looking for doesn&apos;t exist.
    </p>
    <Link to="/" className="btn-gradiant">
      Back to Home
    </Link>
  </div>
);

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(authStateChange());
  }, [dispatch]);

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <main className="flex-grow-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hotel" element={<Hotels />} />
              <Route path="/login" element={<Login />} />
              <Route path="/apartment/:hotel_id" element={<Apartment />} />
              <Route
                path="/order-process"
                element={
                  <PrivateRoute>
                    <OrderProcess />
                  </PrivateRoute>
                }
              />
              <Route
                path="/bookings"
                element={
                  <PrivateRoute>
                    <Bookings />
                  </PrivateRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
