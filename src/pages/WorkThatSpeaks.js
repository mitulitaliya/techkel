// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import mobile_logo from '../assets/images/mobile_logo.svg';
import HeroBaneer from '../components/Hero_banner';
import WorkThatSpeaksDetail from '../components/WorkThatSpeaksDetail';
import LetsBuildCTA from '../components/Let\'sBuildCTA';

const Header = () => {
  return (
    <>
    <HeroBaneer />
     <div className=' pb_100'>
        <div className='Work_page'>
          <WorkThatSpeaksDetail />
        </div>

   
       <div className='container'>
         <LetsBuildCTA />
         {/* <div className='animated_video'>
               <video loop autoPlay muted>
                <source src="/assets/video/animated_video.mp4" type="video/mp4" />
               </video>
          </div> */}
       </div>
    </div>
    
    </>
  );
};

export default Header;
