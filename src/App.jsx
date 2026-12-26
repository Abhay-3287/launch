import { Routes, Route } from "react-router-dom";

import Splash from "./pages/Splash";
import Home from "./pages/home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AIPlanner from "./pages/AIPlanner";
import Explore from "./pages/Explore";
import DestinationDetails from "./pages/DestinationDetails";
import TravellerDiaries from "./pages/TravellerDiaries";
import CategoryDetail from "./pages/CategoryDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import RequestDestination from "./pages/RequestDestination";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import TravelTransport from "./pages/TravelTransport";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NearbyRadius from "./pages/NearbyRadius";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />

        <Route path="/home" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/planner"
          element={
            <ProtectedRoute>
              <AIPlanner />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/request-destination"
          element={
            <ProtectedRoute>
              <RequestDestination />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route path="/transport" element={<TravelTransport />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/nearby" element={<NearbyRadius />} />
        <Route path="/destination/:id" element={<DestinationDetails />} />
        <Route path="/category/:categoryKey" element={<CategoryDetail />} />
        <Route path="/category" element={<CategoryDetail />} />
        <Route path="/categories/:categoryKey" element={<CategoryDetail />} />
        <Route path="/categories" element={<CategoryDetail />} />
        <Route path="/stories" element={<TravellerDiaries />} />
        <Route path="/traveller-diaries" element={<TravellerDiaries />} />
        <Route path="/diaries" element={<TravellerDiaries />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;


