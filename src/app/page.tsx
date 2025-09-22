import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "44px", color: "#27ae60" }}>🌺 Welcome to City Park</h1>
      <img
        src="/park.jpg"
        alt="Beautiful Park"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🏞️ Facilities</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Walking & Jogging Tracks</li>
          <li>Children’s Play Area</li>
          <li>Botanical Garden</li>
          <li>Outdoor Gym</li>
          <li>Picnic & BBQ Spots</li>
          <li>Lake with Boating</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🌍 Vision</h2>
        <p style={{ fontSize: "18px" }}>
          Our park provides a peaceful and green environment for families, fitness 
          lovers, and nature enthusiasts. We aim to maintain cleanliness, safety, 
          and eco-friendly facilities for all visitors.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
