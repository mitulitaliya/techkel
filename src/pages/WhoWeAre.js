// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import mobile_logo from '../assets/images/mobile_logo.svg';
import HeroBaneer from '../components/Hero_banner';
import WhyJoinUs from '../components/WhyJoinUs';
import WorkProcess from '../components/WorkProcess';
import LetsBuildCTA from '../components/Let\'sBuildCTA';
import who_we_are_icon_1 from '../assets/images/who_we_are_icon_1.svg';
import who_we_are_icon_2 from '../assets/images/who_we_are_icon_2.svg';
import who_we_are_icon_3 from '../assets/images/who_we_are_icon_3.svg';
import who_we_are_icon_4 from '../assets/images/who_we_are_icon_4.svg';
import OurMission from '../components/OurMission';
import OurVission from '../components/OurVission';

const Header = () => {

   const whyJoinUsCards = [
    {
      icon: <img src={who_we_are_icon_1} alt="Purpose Driven Work" />,
      title: "UI/UX Design & Prototyping",
      description: " "
    },
    {
      icon: <img src={who_we_are_icon_2} alt="Purpose Driven Work" />,
      title: "Custom Website Design & Development",
      description: " "
    },
    {
      icon: <img src={who_we_are_icon_3} alt="Purpose Driven Work" />,
      title: "Mobile App Design & Development",
      description: " "
    },
    {
      icon: <img src={who_we_are_icon_4} alt="Purpose Driven Work" />,
      title: "Software & Product Engineering",
      description: " "
    }
  ];

  return (
    <>
    <HeroBaneer />
    <WhyJoinUs
        heading="What We Do"
        description="We specialize in crafting digital products and strategies that perform. Our core capabilities include:"
        cards={whyJoinUsCards}
      />
      <OurMission />
      <OurVission />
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
