import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import './App.css';
import Home from './components/Home/Home';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Hotels from './components/Hotels/Hotels';
import Apartment from './components/Apartment/Apartment';
import Login from './components/Login/Login';
import OrderProcess from './components/OrderProcess/OrderProcess';
import PrivateRoute from './components/Login/PrivateRoute';
import { authStateChange } from './redux/Actions/authenticationActions';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(authStateChange());
  }, [dispatch]);

  return (
    <Router className="app">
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
      </Routes>
    </Router>
  );
}

export default App;
