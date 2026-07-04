import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout.jsx";
import AIAssistantPage from "./pages/AIAssistantPage.jsx";
import ConnectionsPage from "./pages/ConnectionsPage.jsx";
import HomeFeedPage from "./pages/HomeFeedPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomeFeedPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/assistant" element={<AIAssistantPage />} />
        <Route path="/connections" element={<ConnectionsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
