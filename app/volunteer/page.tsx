import Link from "next/link";
import RegistrationForm from "../register/RegistrationForm";

export default function VolunteerRegistrationPage() {
  return (
    <main className="registration-page">
      <div className="registration-card registration-card-wide">
        <p className="eyebrow">Ares Company · Oceanside, California</p>
        <h1>Volunteer Registration</h1>
        <p className="registration-lead">
          Participant registration is closed, but we are still welcoming volunteers.
          Thank you for helping make the Norwegian Foot March possible.
        </p>
        <div className="registration-notice">
          <strong>Volunteer sign-up remains open</strong>
          <p>
            Select your preferred assignment and provide your contact and emergency
            contact information. The organizers will use your selection to plan
            volunteer coverage.
          </p>
        </div>
        <RegistrationForm volunteerOnly />
        <div className="confirmation-actions">
          <Link className="btn btn-ghost registration-home-link" href="/">Return to event home</Link>
        </div>
      </div>
    </main>
  );
}
