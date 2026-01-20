import { BrowserRouter, Route, Routes } from "react-router-dom";
import Announcements from "./pages/Announcements";
import Donations from "./pages/Donations";
import Events from "./pages/Events";
import Home from "./pages/Home";
import PrayerTimes from "./pages/PrayerTimes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prayer-times" element={<PrayerTimes />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/events" element={<Events />} />
        <Route path="/donations" element={<Donations />} />
        {/*<route path="/contact" element={<Home />} />
        <route path="/*" element={<Home />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
