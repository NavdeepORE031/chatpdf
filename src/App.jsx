import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Components/Home";
import ChatPage from "./Components/ChatPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Navigate to="/?mode=signin" replace />} />
      <Route path="/signup" element={<Navigate to="/?mode=signup" replace />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  );
}

export default App;
