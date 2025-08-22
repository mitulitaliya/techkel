// src/components/Joincard.js
import React from 'react';

const Joincard = ({ icon, title, description }) => {
  return (
    <div className="purpose-card">
      <div className="icon-wrapper">{icon}</div>
      <h3 className="card-title my_30">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

export default Joincard;
