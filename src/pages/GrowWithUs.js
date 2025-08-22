// src/components/Header.js
import React from 'react';
import { FaRocket, FaLaptopCode, FaUsers, FaChartLine } from 'react-icons/fa';
import HeroBaneer from '../components/Hero_banner';
import WhyJoinUs from '../components/WhyJoinUs';
import MeetTechWizards from '../components/MeetTechWizards';
import grow_page_icon_1 from '../assets/images/grow_page_icon_1.svg';
import grow_page_icon_2 from '../assets/images/grow_page_icon_2.svg';
import grow_page_icon_3 from '../assets/images/grow_page_icon_3.svg';
import grow_page_icon_4 from '../assets/images/grow_page_icon_4.svg';
import Accordian from '../components/Accordian';

const Header = () => {
  const whyJoinUsCards = [
    {
      icon: <img src={grow_page_icon_1} alt="Purpose Driven Work" />,
      title: "Purpose-Driven Work",
      description: "We work on projects that matter. From empowering startups to transforming enterprises, our solutions make real-world impact."
    },
    {
      icon: <img src={grow_page_icon_2} alt="Purpose Driven Work" />,
      title: "Collaborative Culture",
      description: "We believe the best ideas come when people feel heard, supported, and inspired. Expect a culture of open feedback, mentorship, and teamwork."
    },
    {
      icon: <img src={grow_page_icon_3} alt="Purpose Driven Work" />,
      title: "Continuous Learning",
      description: "Growth doesn’t stop at the job title. We offer regular workshops, training sessions, courses, and one-on-one mentoring."
    },
    {
      icon: <img src={grow_page_icon_4} alt="Purpose Driven Work" />,
      title: "Work-Life Harmony",
      description: "We understand life happens outside the office. Flexible hours, remote options, and mental wellness initiatives ensure balance."
    }
  ];

  return (
    <>
      <HeroBaneer />
      <WhyJoinUs
        heading="Why Join Us?"
        description="We don't just offer jobs — we offer careers filled with purpose, challenges, and endless opportunities to learn and evolve. With us, you're not just part of a team — you're part of a culture that values creativity, rewards ideas, and empowers you to be your best self."
        cards={whyJoinUsCards}
      />
      <Accordian />
      <div className='grow_with_us_page'>
        <MeetTechWizards />
      </div>
    </>
  );
};

export default Header;
