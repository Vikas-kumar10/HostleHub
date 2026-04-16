import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CampusCycles from "./component/CampusCycles";
import SignUp from "./component/SignUp";
import LoginForm from "./component/LoginForm";
import ProductList from "./component/ProductList";
import ProductDetails from "./component/ProductDetails";
import UserProfile from "./component/UserProfile";
import SellButton from "./component/SellButton";
import SellBike from "./component/SellBike";
import CycleSellForm from "./component/Sellcycle";
import SellPhone from "./component/SellPhone";
import SellLaptop from "./component/SellLaptop";
import SellGadget from "./component/SellGadget";
import Cart from "./component/Cart";
import Checkout from "./component/Checkout";
import OrderSuccess from "./component/OrderSuccess";
import MyOrders from "./component/MyOrders";
import AdminRoutes from "./routes/AdminRoutes";
import PaymentSuccess from "./component/PaymentSuccess";

// ProtectedRoute to ensure only logged-in users can access certain routes
const ProtectedRoute = ({ children }) => {
  const userId = localStorage.getItem("userId");
  return userId ? children : <Navigate to="/LoginForm" />;
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<CampusCycles />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/LoginForm" element={<LoginForm />} />
          <Route path="/SellButton" element={<SellButton />} />
          <Route path="/SellBike" element={<SellBike />} />
          <Route path="/CycleSellForm" element={<CycleSellForm />} />
          <Route path="/SellPhone" element={<SellPhone />} />
          <Route path="/SellLaptop" element={<SellLaptop />} />
          <Route path="/SellGadget" element={<SellGadget />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Protected Routes (Require Login) */}
          <Route
            path="/ProductList"
            element={
              <ProtectedRoute>
                <ProductList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/users/:id" element={<UserProfile />} />

          {/* Admin Routes */}
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;


