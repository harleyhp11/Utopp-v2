import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import OnboardingPage from "./pages/OnboardingPage";
import StudentHomePage from "./pages/StudentHomePage";
import OrganizerDashboard from "./pages/OrganizerDashboard";

function App() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#4F46E5] to-[#8B5CF6]">
        <div className="text-white text-xl font-semibold">Cargando...</div>
      </div>
    }>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/home" element={<StudentHomePage />} />
        <Route path="/organizer" element={<OrganizerDashboard />} />
      </Routes>
    </Suspense>
  );
}

export default App;
