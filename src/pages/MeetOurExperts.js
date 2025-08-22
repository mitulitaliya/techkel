// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import HeroBaneer from '../components/Hero_banner';
import WhyJoinUs from '../components/WhyJoinUs';
import MeetTechWizards from '../components/MeetTechWizards';
import meet_our_card_icon_1 from '../assets/images/meet_our_card_icon_1.svg';
import meet_our_card_icon_2 from '../assets/images/meet_our_card_icon_2.svg';
import meet_our_card_icon_3 from '../assets/images/meet_our_card_icon_3.svg';
import meet_our_card_icon_4 from '../assets/images/meet_our_card_icon_4.svg';

const Header = () => {

  const whyJoinUsCards = [
    {
      icon: <img src={meet_our_card_icon_1} alt="Purpose Driven Work" />,
      title: "Domain Expertise",
      description: "From front-end finesse to backend brilliance, our experts cover the full tech stack."
    },
    {
      icon: <img src={meet_our_card_icon_2} alt="Purpose Driven Work" />,
      title: "Collaborative Spirit",
      description: "We work together, challenge each other, and grow stronger as a team."
    },
    {
      icon: <img src={meet_our_card_icon_3} alt="Purpose Driven Work" />,
      title: "User-First Thinking",
      description: "Every decision we make is rooted in empathy, usability, and real-world impact."
    },
    {
      icon: <img src={meet_our_card_icon_4} alt="Purpose Driven Work" />,
      title: "Lifelong Learners",
      description: "We continuously upskill, adapt, and innovate to stay ahead of the curve."
    }
  ];


  return (
    <>
    <HeroBaneer />
    <WhyJoinUs
        heading="What Sets Our Team Apart?"
        description="We don't just offer jobs — we offer careers filled with purpose, challenges, and endless opportunities to learn and evolve. With us, you're not just part of a team — you're part of a culture that values creativity, rewards ideas, and empowers you to be your best self."
        cards={whyJoinUsCards}
      />
    <MeetTechWizards />
    </>
  );
};

export default Header;
