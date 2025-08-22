import React from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import mobile_logo from '../assets/images/mobile_logo.svg';
import HeroBaneer from '../components/Hero_banner';
import OurCoureSerives from '../components/OurCoreServices';
import AreaOfMastery from '../components/AreaOfMastery';
import WhatWeDoBest from '../components/WhatWeDoBest';
import WorkProcess from '../components/WorkProcess';
import LetsBuildCTA from '../components/Let\'sBuildCTA';

const Header = () => {
  const location = useLocation();

  // Check if current page is "What We Do Best"
  const isWhatWeDoBest = location.pathname === "/what-we-do-best";

  return (
    <>
      <HeroBaneer />
      <OurCoureSerives />
      <div className='bg_light_grey'>
             <AreaOfMastery />
      </div>
       <WhatWeDoBest />
        <div className='What_we_do_page px_14 meet_tech_wizards'>
           <div className='bg_light_grey'>
            <WorkProcess />
           <div className='container'>
            <LetsBuildCTA />
          </div>
          <div className='animated_video'>
               <video loop autoPlay muted>
                <source src="/assets/video/animated_video.mp4" type="video/mp4" />
               </video>
          </div>
        </div>
       </div>
       
    </>
  );
};

export default Header;
