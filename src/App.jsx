import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; // Import Home component
import TypingPage from "./pages/TypingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} /> {/* Render Home for the root path */}
      <Route path="/typing/:id" element={<TypingPage />} />
    </Routes>
  );
}

export default App;
