import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";                 
import App from "./App";
import Policies from "./pages/Policies";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/policies" element={<Policies />} />
    </Routes>
  </BrowserRouter>
);
