
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantMenu from "./pages/RestaurantMenu";
import Categories from "./pages/Categories";
import Search from "./pages/Search";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Offers from "./pages/Offers";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full flex flex-col">

        {/* NAVBAR */}
        <Navbar />

        {/* MAIN CONTENT */}
        <main className="flex-grow w-full">

          <Routes>

            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* RESTAURANTS */}
            <Route
              path="/restaurants"
              element={<Restaurants />}
            />

            <Route
              path="/restaurants/:name"
              element={<RestaurantMenu />}
            />

            {/* CATEGORIES */}
            <Route
              path="/categories"
              element={<Categories />}
            />

            {/* SEARCH */}
            <Route
              path="/search"
              element={<Search />}
            />

            {/* CART */}
            <Route
              path="/cart"
              element={<Cart />}
            />

            {/* CHECKOUT */}
            <Route
              path="/checkout"
              element={<Checkout />}
            />

            {/* PAYMENT */}
            <Route
              path="/payment"
              element={<Payment />}
            />

            {/* ORDER CONFIRMATION */}
            <Route
              path="/order-success"
              element={<OrderSuccess />}
            />

            {/* MY ORDERS */}
            <Route
              path="/orders"
              element={<Orders />}
            />

            {/* OFFERS */}
            <Route
              path="/offers"
              element={<Offers />}
            />

            {/* PROFILE */}
            <Route
              path="/profile"
              element={<Profile />}
            />

            {/* LOGIN */}
            <Route
              path="/login"
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <h1 className="text-3xl font-bold text-gray-900">
                    Login Page
                  </h1>
                </div>
              }
            />

            {/* REGISTER */}
            <Route
              path="/register"
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <h1 className="text-3xl font-bold text-gray-900">
                    Register Page
                  </h1>
                </div>
              }
            />

            {/* 404 PAGE */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">

                  <h1 className="text-7xl font-extrabold text-orange-500">
                    404
                  </h1>

                  <h2 className="text-3xl font-bold text-gray-900 mt-4">
                    Page Not Found
                  </h2>

                  <p className="text-gray-500 mt-3">
                    Sorry! The page you are looking for does not exist.
                  </p>

                  <Link
                    to="/"
                    className="mt-7 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition"
                  >
                    Go to Home →
                  </Link>

                </div>
              }
            />

          </Routes>

        </main>

        {/* FOOTER */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
