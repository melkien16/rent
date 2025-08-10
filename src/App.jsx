import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SignIn } from "./components/auth/SignIn";
import { SignUp } from "./components/auth/SignUp";
import { UserDashboard } from "./components/dashboard/UserDashboard";
import { AdminDashboard } from "./components/dashboard/AdminDashboard";
import { LandingPage } from "./components/LandingPage";
import { ProductBrowse } from "./components/browse/ProductBrowse";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Support } from "./components/Support";
import NotFound from "./components/NotFound";
import { mockProducts, mockUsers } from "./dummydata";
import ProductDetailWrapper from "./helper/ProductsDetailWrapper";

const AppRoutes = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine if we are on a dashboard route
  const isDashboard =
    location.pathname.startsWith("/user") ||
    location.pathname.startsWith("/admin");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-black font-bold">RS</span>
          </div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Show Navbar and Footer on all non-dashboard pages */}
      {!isDashboard && (
        <Navbar
          onSignInClick={() => navigate("/signin")}
          onBrowseClick={() => navigate("/browse-items")}
        />
      )}
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              onSignInClick={() => navigate("/signin")}
              onBrowseClick={() => navigate("/browse-items")}
            />
          }
        />
        <Route
          path="/signin"
          element={<SignIn onSwitchToSignUp={() => navigate("/signup")} />}
        />
        <Route
          path="/signup"
          element={<SignUp onSwitchToSignIn={() => navigate("/signin")} />}
        />
        <Route
          path="/browse-items"
          element={
            <ProductBrowse
              onProductClick={(product) =>
                navigate(`/browse-items/${product.id}`)
              }
              products={mockProducts}
            />
          }
        />
        <Route path="/browse-items/:id" element={<ProductDetailWrapper />} />
        <Route
          path="/user"
          element={
            <PrivateRoute>
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route path="/support" element={<Support />} />
        {/* Fallback route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isDashboard && <Footer />}
      <ToastContainer />
    </>
  );
};

function PrivateRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  return isAuthenticated ? children : <Navigate to="/signin" replace />;
}

function App() {
  return (
    <AuthProvider mockUsers={mockUsers}>
      <Provider store={store}>
        <Router>
          <AppRoutes />
        </Router>
      </Provider>
    </AuthProvider>
  );
}

export default App;
