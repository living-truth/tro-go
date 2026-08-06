import { useLocation, useParams, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { CheckCircle2 } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ModeBadge from "../components/ui/ModeBadge";
import { useWalletStore } from "../store/walletStore";

const TicketPage = () => {
  const { ticketId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const tickets = useWalletStore((s) => s.tickets);
  const ticket = state?.ticket ?? tickets.find((t) => t.id === ticketId);

  if (!ticket) {
    return (
      <AppShell title="E-ticket">
        <p className="p-4 text-center text-sm text-ink-400">Ticket not found.</p>
      </AppShell>
    );
  }

  return (
    <AppShell title="E-ticket">
      <div className="mx-auto w-full max-w-md space-y-4 p-4 lg:p-6">
        <div className="flex flex-col items-center gap-1 text-center">
          <CheckCircle2 size={36} className="text-forest-500" />
          <p className="text-sm font-medium text-ink-500 dark:text-ink-400">Booking confirmed</p>
        </div>

        <Card className="flex flex-col items-center gap-4">
          <ModeBadge operator={ticket.operator} />
          <QRCodeSVG value={ticket.id} size={160} bgColor="transparent" fgColor="currentColor" className="text-ink-900 dark:text-ink-50" />
          <p className="font-mono text-xs tracking-widest text-ink-400">{ticket.id}</p>

          <div className="w-full space-y-2 border-t border-dashed border-ink-200 pt-4 dark:border-ink-700">
            <Row label="Route" value={`${ticket.fromCity} → ${ticket.toCity}`} />
            <Row label="Terminal" value={ticket.fromStation} />
            <Row label="Date" value={ticket.date} />
            <Row label="Departure" value={ticket.departureTime} />
            <Row label="Arrival" value={ticket.arrivalTime} />
            <Row label="Seat" value={String(ticket.seatNumber)} />
            <Row label="Fare paid" value={`GHS ${ticket.fare.toFixed(2)}`} bold />
          </div>
        </Card>

        <p className="text-center text-xs text-ink-400">
          Show this QR code to the {ticket.operator} conductor at boarding.
        </p>

        <Button variant="secondary" className="w-full" onClick={() => navigate("/wallet")}>
          Back to wallet
        </Button>
      </div>
    </AppShell>
  );
};

const Row = ({ label, value, bold }) => (
  <div className="flex justify-between text-sm">
    <span className="text-ink-500 dark:text-ink-400">{label}</span>
    <span className={bold ? "font-semibold text-ink-900 dark:text-ink-50" : "text-ink-800 dark:text-ink-100"}>
      {value}
    </span>
  </div>
);

export default TicketPage;
