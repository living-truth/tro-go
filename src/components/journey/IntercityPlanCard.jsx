import { useNavigate } from "react-router-dom";
import { Clock, ArrowRight, AlertTriangle } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import ModeBadge from "../ui/ModeBadge";
import { nextTravelDate } from "../../data/intercityRoutes";

const rideLabel = (journey) =>
  [...new Set(journey.legs.map((l) => (l.route.mode === "mmt" ? "Metro Mass" : "trotro")))].join(" then ");

const ConnectorNote = ({ connector, from, to, towardsTerminal }) => {
  if (connector.status === "not-needed") return null;

  if (connector.status === "not-found") {
    return (
      <p className="mb-3 flex items-start gap-1.5 text-xs font-medium text-ruby-600">
        <AlertTriangle size={13} className="mt-px shrink-0" />
        No mapped connection from {from.name} to {to.name}. Plan this part separately.
      </p>
    );
  }

  const { journey, walk, rideStop } = connector;
  const rideFrom = towardsTerminal ? from : rideStop;
  const rideTo = towardsTerminal ? rideStop : to;
  const transferStop = journey?.legs[1]?.route.stops.find((s) => s.id === journey.legs[1].boardId);
  const steps = [];
  if (journey) {
    steps.push(
      `Take a ${rideLabel(journey)} from ${rideFrom.name} to ${rideTo.name}${transferStop ? `, changing at ${transferStop.name}` : ""} (~${journey.totalDurationMins} min, GHS ${journey.totalFare.toFixed(2)})`
    );
  }
  if (walk) {
    const step = `Walk from ${walk.from.name} to ${walk.to.name} (~${walk.durationMins} min)`;
    if (towardsTerminal) steps.push(step);
    else steps.unshift(step);
  }

  return (
    <div className="mb-3 space-y-1 text-xs text-ink-400">
      {steps.map((step) => (
        <p key={step}>{step}</p>
      ))}
    </div>
  );
};

const IntercityPlanCard = ({ plan }) => {
  const navigate = useNavigate();
  const { corridor, direction, originTerminal, destTerminal, connectorToTerminal, connectorFromTerminal } = plan;

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <ModeBadge mode="intercity" />
        <span className="text-sm text-ink-600 dark:text-ink-300">
          {plan.origin.name} → {plan.dest.name}
        </span>
      </div>

      <ConnectorNote connector={connectorToTerminal} from={plan.origin} to={originTerminal} towardsTerminal />

      <div className="mb-2 rounded-xl bg-ink-50 px-3 py-2.5 dark:bg-ink-900">
        <p className="text-sm font-medium text-ink-800 dark:text-ink-100">
          {originTerminal.name} → {destTerminal.name}
        </p>
        <p className="flex items-center gap-1 text-xs text-ink-400">
          <Clock size={12} /> ~{Math.floor(corridor.durationMins / 60)}h {corridor.durationMins % 60}m by coach · STC / VIP / OA
        </p>
      </div>

      <ConnectorNote connector={connectorFromTerminal} from={destTerminal} to={plan.dest} towardsTerminal={false} />

      <Button
        className="w-full"
        onClick={() =>
          navigate(`/booking/${corridor.id}?date=${nextTravelDate(corridor)}&direction=${direction}`)
        }
      >
        See available trips <ArrowRight size={15} />
      </Button>
    </Card>
  );
};

export default IntercityPlanCard;
