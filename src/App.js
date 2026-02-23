import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Stories";
import StoryDetails from "./pages/StoryDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story/:id" element={<StoryDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
