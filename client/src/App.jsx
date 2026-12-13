import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// =====================================================
// ADMIN
// =====================================================

import AdminLayout from "./admin/AdminLayout/AdminLayout";
import ProtectedAdminRoute from "./admin/ProtectedAdminRoute";

import Dashboard from "./admin/Dashboard/Dashboard";
import Products from "./admin/Products/Products";
import CreateProduct from "./admin/CreateProduct/CreateProduct";
import EditProduct from "./admin/EditProduct/EditProduct";
import Orders from "./admin/Orders/Orders";
import Categories from "./admin/Categories/Categories";
import Customers from "./admin/Customers/Customers";
import AdminLogin from "./admin/adminLogin/AdminLogin";
import Settings from "./admin/settings/Settings";
import SupportMessages from "./admin/SupportMessages/SupportMessages";
import AdminForgotPassword from "./admin/AdminForgotPassword/AdminForgotPassword";
import AdminResetPassword from "./admin/AdminResetPassword/AdminResetPassword";

// =====================================================
// CUSTOMER PAGES
// =====================================================

import Home from "./pages/Home/Home";
import ProductsPage from "./pages/Products/Products";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

// CUSTOMER SUPPORT PAGES

import ContactUs from "./pages/Supports/ContactUs";
import HelpCenter from "./pages/Supports/HelpCenter";
import ShippingInformation from "./pages/Supports/ShippingInformation";
import ReturnsRefunds from "./pages/Supports/ReturnsRefunds";
import TrackOrder from "./pages/Supports/TrackOrder";
import FAQ from "./pages/Supports/FAQ";
import MySupportMessages from "./pages/Supports/MySupportMessages";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Profile from "./pages/Profile/Profile";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";

import OrderDetails from "./pages/Orders/OrderDetails";
import OrderSuccess from "./pages/OrderSuccess/OrderSuccess";

import PaymentCallback from "./pages/Payment/PaymentCallback";


function App() {
  return (
    <Routes>

      {/* =====================================================
          CUSTOMER STOREFRONT
      ===================================================== */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/products"
        element={<ProductsPage />}
      />

      <Route
        path="/products/:slug"
        element={<ProductDetails />}
      />


      {/* =====================================================
          CUSTOMER AUTH
      ===================================================== */}

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />


      {/* =====================================================
          CUSTOMER CART
      ===================================================== */}

      <Route
        path="/cart"
        element={<Cart />}
      />


      {/* =====================================================
          CUSTOMER CHECKOUT
      ===================================================== */}

      <Route
        path="/checkout"
        element={<Checkout />}
      />


      {/* CUSTOMER ORDERS */}

      <Route
        path="/orders/:id"
        element={<OrderDetails />}
      />

      <Route
        path="/order-success"
        element={<OrderSuccess />}
      />


      {/* PAYSTACK CALLBACK */}

      <Route
        path="/payment/callback"
        element={<PaymentCallback />}
      />

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin/forgot-password"
        element={<AdminForgotPassword />}
      />

      <Route
        path="/admin/reset-password"
        element={<AdminResetPassword />}
      />

      {/* CUSTOMER SUPPORT */}

      <Route
        path="/contact"
        element={<ContactUs />}
      />

      <Route
        path="/help"
        element={<HelpCenter />}
      />

      

      <Route
        path="/shipping"
        element={<ShippingInformation />}
      />
      

      <Route
        path="/returns"
        element={<ReturnsRefunds />}
      />

      <Route
        path="/track-order"
        element={<TrackOrder />}
      />

      <Route
        path="/my-support-messages"
        element={<MySupportMessages />}
      />

      <Route
        path="/faq"
        element={<FAQ />}
      />

      {/*PROTECTED ADMIN AREA*/}

      <Route element={<ProtectedAdminRoute />}>

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          {/* Dashboard */}

          <Route
            index
            element={<Dashboard />}
          />


          {/* Products */}

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="products/create"
            element={<CreateProduct />}
          />

          <Route
            path="products/:id/edit"
            element={<EditProduct />}
          />


          {/* Categories */}

          <Route
            path="categories"
            element={<Categories />}
          />


          {/* Orders */}

          <Route
            path="orders"
            element={<Orders />}
          />


          {/* Customers */}

          <Route
            path="customers"
            element={<Customers />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

          {/* Support Messages */}
          <Route
            path="support-messages"
            element={<SupportMessages />}
          />

        </Route>

      </Route>


      {/*UNKNOWN ROUTES */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}

export default App;