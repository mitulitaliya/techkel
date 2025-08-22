// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import mobile_logo from '../assets/images/mobile_logo.svg';
import HeroBaneer from '../components/Hero_banner';
import WhyJoinUs from '../components/WhyJoinUs';
import OurCoreServices from '../components/OurCoreServices';
import LetsBuildCTA from '../components/Let\'sBuildCTA';
import PricingPlans from '../components/Plans';
import hire_devloper_icon_1 from '../assets/images/hire_devloper_icon_1.svg';
import hire_devloper_icon_2 from '../assets/images/hire_devloper_icon_2.svg';
import hire_devloper_icon_3 from '../assets/images/hire_devloper_icon_3.svg';
import hire_devloper_icon_4 from '../assets/images/hire_devloper_icon_4.svg';

const Header = () => {

  const whyJoinUsCards = [
    {
      icon: <img src={hire_devloper_icon_1} alt="Purpose Driven Work" />,
      title: "Highly Skilled & Tech-Savvy Talent Pool",
      description: "India produces over 1.5 million engineering graduates every year, with a strong emphasis on computer science, AI, and full-stack development. You get access to top-tier developers who are trained in modern frameworks, tools, and best practices."
    },
    {
      icon: <img src={hire_devloper_icon_2} alt="Purpose Driven Work" />,
      title: "Continuous Learning & Innovation",
      description: "India’s tech community is thriving — with developers actively learning emerging technologies like AI/ML, Blockchain, AR/VR, and Cloud Computing. You’ll always find future-ready talent eager to innovate and evolve with your product."
    },
    {
      icon: <img src={hire_devloper_icon_3} alt="Purpose Driven Work" />,
      title: "Significant Cost Advantage",
      description: "Hiring in India can reduce your development costs by up to 60–70% compared to North America or Europe — without compromising quality. This allows you to build and scale faster while maintaining financial efficiency."
    },
    {
      icon: <img src={hire_devloper_icon_4} alt="Purpose Driven Work" />,
      title: "Time Zone Flexibility",
      description: "Indian developers are accustomed to working with global clients. Whether you’re based in the US, UK, Europe, or the Middle East — you’ll benefit from overlapping work hours, ensuring smooth communication and real-time collaboration."
    }
  ];

  return (
    <>
    <HeroBaneer />
     <WhyJoinUs
        heading="Why Hire Developers from India?"
        description="India has become the go-to destination for businesses worldwide looking to scale their development teams. With a massive pool of skilled professionals, strong communication capabilities, and a deep-rooted culture of technology and innovation, Indian developers offer world-class expertise at a fraction of the cost."
        cards={whyJoinUsCards}
      />
    <div className='hire_devloper_page'>
      <div className='bg_light_grey'>
        <OurCoreServices />
      </div>
       
    </div>
    <PricingPlans />
    <div className='hire_devloper_page pb_100'>
      <div className='container'>
         <LetsBuildCTA />
      </div>
    </div>
    
    </>
  );
};

export default Header;
