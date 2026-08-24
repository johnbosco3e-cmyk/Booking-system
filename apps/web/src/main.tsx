import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <main>
      <section aria-labelledby="welcome-title">
        <p className="eyebrow">Booking System</p>
        <h1 id="welcome-title">Appointments, without the back-and-forth.</h1>
        <p>The customer booking flow and business dashboard are ready for the next milestone.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);
