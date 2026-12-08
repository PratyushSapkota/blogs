import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Blog from "./pages/Blog";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<Blog />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
