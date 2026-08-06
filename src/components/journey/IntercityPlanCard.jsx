import { useNavigate } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import ModeBadge from "../ui/ModeBadge";

const IntercityPlanCard = ({ plan }) => {
  const navigate = useNavigate();
  const { corridor, direction, originTerminal, destTerminal, connectorToTerminal, connectorFromTerminal } = plan;

  const totalConnectorMins =
    (connectorToTerminal?.totalDurationMins ?? 0) + (connectorFromTerminal?.totalDurationMins ?? 0);

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <ModeBadge mode="intercity" />
        <span className="text-sm text-ink-600 dark:text-ink-300">
          {plan.origin.name} → {plan.dest.name}
        </span>
      </div>

      {connectorToTerminal && (
        <p className="mb-2 text-xs text-ink-400">
          Ride a trotro from {plan.origin.name} to {originTerminal.name} (~{connectorToTerminal.totalDurationMins} min, GHS {connectorToTerminal.totalFare.toFixed(2)})
        </p>
      )}

      <div className="mb-2 rounded-xl bg-ink-50 px-3 py-2.5 dark:bg-ink-900">
        <p className="text-sm font-medium text-ink-800 dark:text-ink-100">
          {originTerminal.name} → {destTerminal.name}
        </p>
        <p className="flex items-center gap-1 text-xs text-ink-400">
          <Clock size={12} /> ~{Math.floor(corridor.durationMins / 60)}h {corridor.durationMins % 60}m by coach · STC / VIP / OA
        </p>
      </div>

      {connectorFromTerminal && (
        <p className="mb-3 text-xs text-ink-400">
          Then a trotro from {destTerminal.name} to {plan.dest.name} (~{connectorFromTerminal.totalDurationMins} min, GHS {connectorFromTerminal.totalFare.toFixed(2)})
        </p>
      )}

      {totalConnectorMins > 0 && <div className="mb-3" />}

      <Button
        className="w-full"
        onClick={() =>
          navigate(`/booking/${corridor.id}?direction=${direction}`)
        }
      >
        See available trips <ArrowRight size={15} />
      </Button>
    </Card>
  );
};

export default IntercityPlanCard;
