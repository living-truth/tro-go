import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FareCalculator from "./pages/FareCalculator";
import LiveMap from "./pages/LiveMap";
import WalletPage from "./pages/Wallet";
import BookingSearch from "./pages/BookingSearch";
import BookingResults from "./pages/BookingResults";
import BookingSeats from "./pages/BookingSeats";
import TicketPage from "./pages/Ticket";
import Saved from "./pages/Saved";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fares" element={<FareCalculator />} />
        <Route path="/map" element={<LiveMap />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/booking" element={<BookingSearch />} />
        <Route path="/booking/seats" element={<BookingSeats />} />
        <Route path="/booking/:corridorId" element={<BookingResults />} />
        <Route path="/ticket/:ticketId" element={<TicketPage />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
