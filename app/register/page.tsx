import Link from "next/link";

export default function RegistrationPage() {
  return (
    <main className="registration-page">
      <div className="registration-card">
        <p className="eyebrow">Ares Company · Oceanside, California</p>
        <h1>Participant Registration Closed</h1>
        <p className="registration-lead">
          Thank you for the tremendous interest in the Norwegian Foot March.
          We have reached 62 participant registrations, and the participant
          registration period is now closed.
        </p>
        <div className="registration-notice">
          <strong>Thank you for your support</strong>
          <p>
            We appreciate everyone who signed up to take part in this event.
            Participant registration is no longer available.
          </p>
        </div>
        <div className="confirmation-actions">
          <Link className="btn btn-primary" href="/volunteer">Register as a volunteer</Link>
          <Link className="btn btn-ghost registration-home-link" href="/">Return to event home</Link>
        </div>
      </div>
    </main>
  );
}
