

 // src/components/Header.js
import React from 'react'
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import eyese_logo from '../assets/images/eyese_logo.png';
import project1 from '../assets/images/project_1.png';


const Work = () => {
  return (
   <div id="ecommerce" className='work_show'>
                  <div className='work_logo d-flex'>
                     <img src= {eyese_logo} />
                     <div>
                        <div className="product_category ml_30"> eCommerce Solutions</div>
                     </div>
                  </div>
                  <div className='product_info_text mt_40'>
                     <p>Since launching the new site, we've seen a significant boost in conversions and customer engagement. From smooth navigation to a seamless checkout experience, everything works flawlessly.  Highly professional, responsive, and committed — I strongly recommend Techkel for any eCommerce solution</p>
                  </div>
                  <div className='work_portfolio mt_48'>
                     <img src={project1} />
                  </div>
      </div>
  );
};

export default Work;








