import { useEffect, useState } from "react";

const steps = ["Plan the task", "Search documents", "Call the model", "Get approval", "Send the result"];

export default function CrashDemo() {
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const [down, setDown] = useState(false);
  const [kills, setKills] = useState(0);
  const finished = done === steps.length;

  useEffect(() => {
    if (!running || finished) return;
    const timer = setTimeout(() => (down ? setDown(false) : setDone((n) => n + 1)), down ? 1800 : 1300);
    return () => clearTimeout(timer);
  }, [running, down, done, finished]);

  const start = () => { setDone(0); setKills(0); setDown(false); setRunning(true); };
  const kill = () => { setDown(true); setKills((n) => n + 1); };
  const live = running && !finished;

  let message = "Start the workflow, then try to break it.";
  if (down) message = `Server killed. ${done} completed steps are safe in the event log.`;
  else if (finished) message = `Finished. Crashes: ${kills}. Steps run twice: 0.`;
  else if (live) message = kills ? `Restarted and resumed at step ${done + 1}.` : `Running step ${done + 1}.`;

  return (
    <div className={down ? "crash down" : "crash"}>
      <h3>Try to break my workflow</h3>
      <p>A small simulation of the crash recovery in Forge.</p>
      <ol>
        {steps.map((step, i) => (
          <li key={step} className={i < done ? "done" : live && !down && i === done ? "now" : ""}>
            <i>{i < done ? "✓" : i + 1}</i>{step}
          </li>
        ))}
      </ol>
      <p className="crash-status" role="status">{message}</p>
      <div className="crash-buttons">
        <button onClick={start} disabled={live}>{finished ? "Run again" : "Start workflow"}</button>
        <button className="kill" onClick={kill} disabled={!live || down}>Kill the server</button>
      </div>
    </div>
  );
}
