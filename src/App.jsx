import { Routes, Route } from "react-router-dom";
import TrackOrder from "./pages/TrackOrder";
import ScratchCard from "./pages/ScratchCard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TrackOrder />} />
      <Route path="/scratch" element={<ScratchCard />} />
    </Routes>
  );
}
