import React from 'react';
import { FaCheck } from 'react-icons/fa';
import coure_services_1 from '../assets/images/coure_services_1.svg';

const Servicecard = ({ icon, title, subtitle, points }) => {
  return (
    <div className="card">
      <div className="card-title justify-content-start">
        <div className='title-icon'><img src={icon} alt={title} className="" /></div>
        <div className=''>
          <h3>{title}</h3>
          <p className="card-subtitle">{subtitle}</p>
        </div>
        
      </div>
      

      <div className="card-content">
        <h4>What you get</h4>
        <ul>
          {points.map((point, idx) => (
            <li key={idx}>
              <span className="check-wrapper">
                <FaCheck className="check-icon" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Servicecard;
