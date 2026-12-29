import { useEffect, useState } from "react";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return "Good morning.";
  if (hour >= 12 && hour < 17) return "Good afternoon.";
  if (hour >= 17 && hour < 21) return "Good evening.";

  return "Good night.";
}

export default function WelcomeSection() {
  const [visible, setVisible] = useState(true);
  const [rendered, setRendered] = useState(true);
  const [greeting] = useState(getGreeting);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    const removeTimer = setTimeout(() => {
      setRendered(false);
    }, 4800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!rendered) return null;

  return (
    <section
      className={`welcome-section ${visible ? "welcome-visible" : "welcome-hidden"}`}
      aria-live="polite"
    >
      <h1>{greeting}</h1>
    </section>
  );
}
