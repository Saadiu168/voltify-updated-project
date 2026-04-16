import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Home from "./pages/Home";
import WorkerList from "./pages/WorkerList";
import WorkerProfile from "./pages/WorkerProfile";
import Chat from "./pages/Chat";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import Legal from "./pages/Legal";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="workers" element={<WorkerList />} />
          <Route path="workers/:id" element={<WorkerProfile />} />
          <Route path="chat" element={<Chat />} />
          <Route path="chat/:id" element={<Chat />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="profile" element={<Profile />} />
          <Route path="terms" element={<Legal />} />
          <Route path="privacy" element={<Legal />} />
          <Route path="cookies" element={<Legal />} />
        </Route>
      </Routes>
    </Router>
  );
}
