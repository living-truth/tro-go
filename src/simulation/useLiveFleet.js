import { useEffect, useRef, useState } from "react";
import { createFleet, stepFleet } from "./vehicleSimulation";

const TICK_MS = 1000;

export function useLiveFleet() {
  const [fleet, setFleet] = useState(() => createFleet());
  const lastTickRef = useRef(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const dt = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;
      setFleet((prev) => stepFleet(prev, dt));
    }, TICK_MS);

    return () => clearInterval(interval);
  }, []);

  return fleet;
}
