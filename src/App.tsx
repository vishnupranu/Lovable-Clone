import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Enterprise from "./pages/Enterprise";
import Security from "./pages/Security";
import Community from "./pages/Community";
import Templates from "./pages/Templates";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import Solution from "./pages/Solution";
import { Guides, Support, Brand } from "./pages/Simple";
import NotFound from "./pages/NotFound";
import Build from "./pages/Build";
import Login from "./pages/Login";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth + IDE have their own full-screen layouts */}
          <Route path="/login" element={<Login />} />
          <Route
            path="/build"
            element={
              <ProtectedRoute>
                <Build />
              </ProtectedRoute>
            }
          />

          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/enterprise" element={<Enterprise />} />
            <Route path="/enterprise-landing" element={<Enterprise />} />
            <Route path="/security" element={<Security />} />
            <Route path="/community" element={<Community />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/solutions/:slug" element={<Solution />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/support" element={<Support />} />
            <Route path="/brand" element={<Brand />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
