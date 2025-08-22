// src/components/WhyJoinUs.js
import React from 'react';
import Joincard from './Joincard';

const WhyJoinUs = ({ heading, description, cards }) => {
  return (
    <div className='why_join_us py_100'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-10 mb_68'>
            <h4 className='headding '>{heading}</h4>
            <p className='mt_30'>{description}</p>
          </div>
        </div>
        <div className='row'>
          {cards.map((card, index) => (
            <div key={index} className='col-xl-3 col-md-6 col-lg-6'>
              <Joincard
                icon={card.icon}
                title={card.title}
                description={card.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyJoinUs;
