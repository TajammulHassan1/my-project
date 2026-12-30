import "./style.css";

import React, { useState } from "react";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [visaType, setVisaType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passport, setPassport] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");

  const visas = [
    {
      name: "14 Days Tourist Visa",
      price: "AED 350",
      description: "For short visits to Dubai."
    },
    {
      name: "30 Days Tourist Visa",
      price: "AED 450",
      description: "For holidays and family visits."
    },
    {
      name: "60 Days Tourist Visa",
      price: "AED 700",
      description: "For longer visits to the UAE."
    }
  ];

  function submitApplication(event) {
    event.preventDefault();

    const applicationNumber =
      "DUB" + Math.floor(100000 + Math.random() * 900000);

    alert(
      "Demo application created!\nYour reference number: " +
      applicationNumber
    );

    setShowForm(false);
    setName("");
    setEmail("");
    setPassport("");
    setVisaType("");
  }

  return (
    <div>
      <header className="navbar">
        <h2>DubaiVisa</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#visas">Visa Services</a>
          <a href="#tracking">Track Application</a>
        </nav>
        <button onClick={() => setShowForm(true)}>
          Apply Now
        </button>
      </header>

      <section className="hero" id="home">
        <div>
          <p className="small-title">WELCOME TO DUBAI VISA SERVICES</p>
          <h1>Your Journey to Dubai Starts Here</h1>
          <p>
            Explore visa application services with a simple
            application experience and convenient tracking.
          </p>
          <button onClick={() => setShowForm(true)}>
            Start Your Application
          </button>
        </div>
      </section>

      <section className="services" id="visas">
        <h2>Choose Your Dubai Visa</h2>
        <p>Select a visa service to begin your application.</p>

        <div className="visa-grid">
          {visas.map((visa) => (
            <div className="visa-card" key={visa.name}>
              <h3>{visa.name}</h3>
              <h2>{visa.price}</h2>
              <p>{visa.description}</p>
              <button
                onClick={() => {
                  setVisaType(visa.name);
                  setShowForm(true);
                }}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
        <p className="notice">
          Prices are demonstration values, not verified official fees.
          Visa approval is decided by the relevant UAE authorities.
        </p>
      </section>

      <section className="tracking" id="tracking">
        <h2>Track Your Application</h2>
        <p>Enter your application reference number.</p>
        <input
          type="text"
          placeholder="Example: DUB123456"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
        />
        <button
          onClick={() =>
            alert(
              "This is a demo tracking page. Live tracking will be connected to the database later."
            )
          }
        >
          Track Application
        </button>
      </section>

      {showForm && (
        <div className="modal">
          <form className="application-form" onSubmit={submitApplication}>
            <button
              type="button"
              className="close"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <h2>Visa Application Form</h2>

            <label>Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />

            <label>Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <label>Passport Number</label>
            <input
              required
              value={passport}
              onChange={(e) => setPassport(e.target.value)}
              placeholder="Enter passport number"
            />

            <label>Visa Type</label>
            <select
              required
              value={visaType}
              onChange={(e) => setVisaType(e.target.value)}
            >
              <option value="">Select visa type</option>
              {visas.map((visa) => (
                <option key={visa.name} value={visa.name}>
                  {visa.name}
                </option>
              ))}
            </select>

            <button type="submit">
              Submit Demo Application
            </button>

            <p className="notice">
              Demo only: this form does not securely save or submit
              a real visa application.
            </p>
          </form>
        </div>
      )}

      <footer>
        <h3>DubaiVisa</h3>
        <p>Visa application management platform</p>
        <p>© 2026 DubaiVisa. All rights reserved.</p>
      </footer>
    </div>
  );
}
