import React from 'react';
import our_vission from '../assets/images/our_vission.png';
const OurVission = () => {
  return (
    <section className="vision-section container py_100">
        <div className='container'>
            <div className='row align-items-center justify-content-center'>
                <div className='col-md-4'>
                      <div className="image-wrapper ">
                            <img src={our_vission} alt="Team working together" 
                        className="img-fluid rounded-image" />
                        </div>
                </div>
                <div className='col-md-6 offset-md-1'>
                    <h2 className="headding">Our Vision</h2>
                        <p className="mt_30">
                            To design and deliver meaningful digital solutions that empower businesses, delight users, and drive measurable results — all while nurturing a culture of creativity, empathy, and excellence.
                        </p>

                </div>  
            </div>
        </div>
     </section>
  );
};
export default OurVission;
