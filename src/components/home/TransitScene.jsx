import { BusFront, MapPin, Radio } from "lucide-react";

const TransitScene = () => {
  return (
    <div className="transit-scene" aria-label="Animated illustration of buses moving through Accra">
      <div className="transit-scene__skyline" aria-hidden="true">
        <span className="h-10" />
        <span className="h-16" />
        <span className="h-12" />
        <span className="h-20" />
        <span className="h-14" />
        <span className="h-24" />
        <span className="h-12" />
      </div>

      <div className="transit-scene__status">
        <span className="transit-scene__pulse" />
        <Radio size={13} />
        Simulated live movement
      </div>

      <div className="transit-scene__stop transit-scene__stop--left">
        <MapPin size={14} />
        Circle
      </div>
      <div className="transit-scene__stop transit-scene__stop--right">
        <MapPin size={14} />
        Achimota
      </div>

      <div className="transit-scene__road" aria-hidden="true">
        <div className="transit-scene__lane" />
        <div className="transit-scene__bus transit-scene__bus--one">
          <BusFront size={19} />
          <span>MMT</span>
        </div>
        <div className="transit-scene__bus transit-scene__bus--two">
          <BusFront size={17} />
          <span>TRO</span>
        </div>
      </div>
    </div>
  );
};

export default TransitScene;
