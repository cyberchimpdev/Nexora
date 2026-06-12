import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import AuthProvider from "./context/AuthContext";
import ScrollProgress from "./components/common/ScrollProgress";
import ProtectedRoute from "./components/common/ProtectedRoute";
import RoleRoute from "./components/common/RoleRoute";

import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";

import EntrepreneurDashboardPage from "./pages/EntrepreneurDashboardPage";
import AnalyzerPage from "./pages/AnalyzerPage";
import AnalysisResultPage from "./pages/AnalysisResultPage";
import MyConceptsPage from "./pages/MyConceptsPage";
import ConceptDetailPage from "./pages/ConceptDetailPage";

import InvestorDashboardPage from "./pages/InvestorDashboardPage";
import PreferencesPage from "./pages/PreferencesPage";
import MarketplacePage from "./pages/MarketplacePage";
import StartupDetailPage from "./pages/StartupDetailPage";
import WatchlistPage from "./pages/WatchlistPage";

import MessagesPage from "./pages/MessagesPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/entrepreneur/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="entrepreneur">
                  <EntrepreneurDashboardPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/entrepreneur/analyzer"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="entrepreneur">
                  <AnalyzerPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/entrepreneur/analyzer/result"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="entrepreneur">
                  <AnalysisResultPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/entrepreneur/concepts"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="entrepreneur">
                  <MyConceptsPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/entrepreneur/concepts/:id"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="entrepreneur">
                  <ConceptDetailPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investor/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="investor">
                  <InvestorDashboardPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investor/preferences"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="investor">
                  <PreferencesPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investor/marketplace"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="investor">
                  <MarketplacePage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investor/startups/:id"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="investor">
                  <StartupDetailPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/investor/watchlist"
            element={
              <ProtectedRoute>
                <RoleRoute allowedRole="investor">
                  <WatchlistPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:userId"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollProgress />
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
