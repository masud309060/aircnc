<img src="https://i.imgur.com/QuV77Z5.png" alt="aircnc logo" height="100"/>

# AirCnc (Hotels)
A full-stack hotel & apartment booking web application built with **Vite + React**, **Redux**, **Firebase Auth**, and an **Express + MongoDB** backend. Users can search destinations with live location autocomplete, pick arrival/departure dates and guests, filter stays, view interactive Google Maps locations, authenticate with Email/Password or Google, complete a 3-step reservation checkout, and manage bookings in **My Bookings**.

### [Live website](https://aircnc-hotels.web.app/)

![](https://raw.githubusercontent.com/masud309060/aircnc/main/public/images/aircnc.png)

## Features
- **Live Location Autocomplete**: Debounced destination search powered by the Open-Meteo Geocoding API.
- **Interactive Stays & Map**: Filter stays by guest capacity, cancellation flexibility, price tier, and top ratings alongside an embedded Google Map for the searched location.
- **Experiences & Homes Carousels**: Responsive carousels (`react-multi-carousel`) with card skeleton loaders and error/retry states.
- **Authentication**: Email/Password sign-up & sign-in (with password visibility toggle) and Google Sign-In via Firebase v13, with persistent auth state across routes.
- **3-Step Booking Checkout**: Review house rules → message the host → confirm payment (`POST /api/booking` saved to MongoDB).
- **My Bookings (`/bookings`)**: View confirmed reservations and cancel bookings with a confirmation modal (`DELETE /api/booking/:id`).
- **Performance**: Route-based code splitting with `React.lazy` & `Suspense` and Vite vendor chunking.

## Front-end Tech Stack
1. **Vite 8** & **React 19** (JSX)
2. **Redux 5**, **React-Redux 9**, & **Redux Thunk 3**
3. **React Router DOM 7**
4. **Bootstrap 5** & **React-Bootstrap 2**
5. **Material UI (`@mui/material`)**
6. **Firebase 13** (Authentication)
7. **React Multi Carousel** & **Moment.js**

## Back-end Tech Stack
1. **Node.js** & **Express 5**
2. **MongoDB Atlas** & **Mongoose 9**
3. **CORS**, **Morgan**, **Dotenv**, & **Shortid**
4. Hosted on **Render** (`https://air-cnc-server.onrender.com`)

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root (see `.env.example`):
   ```env
   VITE_API_URL=https://air-cnc-server.onrender.com
   ```
   *(Or `http://localhost:5000` when running `air-cnc-server` locally.)*
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

> Follow me on
**[My Portfolio](https://portfolio-of-md-masud-rana.netlify.app/)** ||
**[My LinkedIn](https://www.linkedin.com/in/masud309060/)**
