import { useCallback, useEffect, useRef, useState } from "react";

const stages = [
  ["Kafka topic", "department event arrives"],
  ["Hash check", "has anything changed?"],
  ["PostgreSQL", "record is upserted"],
  ["Change event", "published downstream"]
];

export default function EventFlow() {
  const [packets, setPackets] = useState([]);
  const [log, setLog] = useState("Waiting for an event");
  const count = useRef(0);

  const send = useCallback(() => {
    const id = ++count.current;
    setPackets((p) => [...p.slice(-4), { id, duplicate: id % 3 === 0 }]);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && send(), 3200);
    return () => clearInterval(timer);
  }, [send]);

  const finish = ({ id, duplicate }) => {
    setPackets((p) => p.filter((x) => x.id !== id));
    setLog(duplicate ? `Event ${id}: same hash, skipped` : `Event ${id}: saved and published`);
  };

  return (
    <div className="flow">
      <div className="flow-head"><b>Event pipeline</b><span>simulation</span></div>
      <div className="flow-track">
        {stages.map(([name, note]) => (
          <div className="flow-stage" key={name}><i /><div><b>{name}</b><span>{note}</span></div></div>
        ))}
        {packets.map((packet) => (
          <span key={packet.id} className={packet.duplicate ? "packet duplicate" : "packet"} onAnimationEnd={() => finish(packet)} />
        ))}
      </div>
      <div className="flow-foot"><span role="status">{log}</span><button onClick={send}>Send event</button></div>
    </div>
  );
}