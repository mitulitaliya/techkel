import React from 'react';
import missionimg from '../assets/images/missionimg.png';
const OurMission = () => {
  return (
    <section className="mission-section container py_100">
        <div className='container'>
            <div className='row'>
                <div className='col-md-10'>
                    <h2 className="headding">Our Mission</h2>
                        <p className="mt_30">
                            To design and deliver meaningful digital solutions that empower 
                        businesses, delight users, and drive measurable results —
                            all while nurturing a culture of creativity, empathy, and excellence.
                        </p>

                </div>
                <div className='col-md-12'>
                      <div className="image-wrapper mt_40">
                            <img src={missionimg} alt="Team working together" 
                        className="img-fluid rounded-image" />
                        </div>
                </div>
            </div>
        </div>
     </section>
  );
};
export default OurMission;
