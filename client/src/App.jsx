import { Routes, Route } from "react-router-dom";
import AdminRoute from "./routes/AdminRoute";
import Home from "./pages/public/Home";
import Marketplace from "./pages/public/Marketplace";
import Services from "./pages/public/Services";
import TrainersPublic from "./pages/public/TrainersPublic";
import VetsPublic from "./pages/public/VetsPublic";
import Shop from "./pages/public/Shop";
import Contact from "./pages/public/Contact";
import MarketplaceDetail from "./pages/public/MarketplaceDetail";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminOrders from "./pages/dashboard/AdminOrders";
import Dashboard from "./pages/dashboard/Dashboard";
import Notifications from "./pages/dashboard/Notifications";
import Profile from "./pages/dashboard/Profile";
import Admin from "./pages/dashboard/Admin";

import Horses from "./pages/horses/Horses";
import Equipment from "./pages/equipment/Equipment";
import Trainers from "./pages/trainers/Trainers";
import Supplies from "./pages/supplies/Supplies";
import Medicines from "./pages/medicines/Medicines";
import Vets from "./pages/vets/Vets";

import ProtectedRoute from "./routes/ProtectedRoute";

import Cart from "./pages/public/Cart";
import Checkout from "./pages/public/Checkout";
function ProtectedPage({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

function App() {
  return (
    <Routes>
      {/* Public website routes */}
      <Route path="/" element={<Home />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/services" element={<Services />} />
      <Route path="/trainers-public" element={<TrainersPublic />} />
      <Route path="/vets-public" element={<VetsPublic />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/marketplace/:type/:id" element={<MarketplaceDetail />} />

      {/* Auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
<Route
  path="/dashboard"
  element={
    <AdminRoute>
      <Dashboard />
    </AdminRoute>
  }
/>
<Route
  path="/admin/orders"
  element={
    <AdminRoute>
      <AdminOrders />
    </AdminRoute>
  }
/>
<Route
  path="/admin"
  element={
    <AdminRoute>
      <Admin />
    </AdminRoute>
  }
/>

      <Route
        path="/horses"
        element={
          <ProtectedPage>
            <Horses />
          </ProtectedPage>
        }
      />

      <Route
        path="/equipment"
        element={
          <ProtectedPage>
            <Equipment />
          </ProtectedPage>
        }
      />

      <Route
        path="/trainers"
        element={
          <ProtectedPage>
            <Trainers />
          </ProtectedPage>
        }
      />

      <Route
        path="/supplies"
        element={
          <ProtectedPage>
            <Supplies />
          </ProtectedPage>
        }
      />

      <Route
        path="/medicines"
        element={
          <ProtectedPage>
            <Medicines />
          </ProtectedPage>
        }
      />

      <Route
        path="/vets"
        element={
          <ProtectedPage>
            <Vets />
          </ProtectedPage>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedPage>
            <Notifications />
          </ProtectedPage>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedPage>
            <Profile />
          </ProtectedPage>
        }
      />

      
    </Routes>
  );
}

export default App;