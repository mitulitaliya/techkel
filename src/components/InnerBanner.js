// src/components/Header.js
import React from 'react';
import { useLocation } from 'react-router-dom';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import { Link, NavLink } from "react-router-dom";

const InnerBaneer = () => {
  const location = useLocation();
  const path = location.pathname;

  

  // ✅ Content based on path
  const pageContent = {
    '/what-we-do-best': {
      heading: 'Crafting Digital Experiences That Drive Results',
      paragraph: 'At the heart of everything we do lies a deep commitment to innovation, quality, and results. We don’t just build products—we build solutions that empower businesses to thrive in the digital age. From sleek websites to complex enterprise.',
      button: 'Let’s Connect',
    },
    '/work-that-speaks': {
      heading: 'Real Results. Tangible Impact. Proven Excellence',
      paragraph: 'Every project we take on tells a story — of challenges overcome, goals achieved, and innovation brought to life. Our work isn’t just about code or design; it’s about creating experiences that drive business growth and user satisfaction.',
      button: 'Let’s Connect',
    },
    '/grow-with-us': {
      heading: 'Your Talent. Our Platform. Infinite Possibilities.',
      paragraph: 'We’re more than a company — we’re a community of thinkers, creators, and doers. At the core of our culture is a passion for learning, collaboration, and continuous growth. Whether you re a seasoned expert or an emerging talent, we offer the t',
      button: 'Join Our Team',
    },
    '/who-we-are': {
      heading: 'Vision-Driven. People-Focused. Future-Ready.',
      paragraph: 'We are a team of strategists, creatives, developers, and innovators driven by one mission — to craft powerful digital experiences that fuel business growth. With deep roots in design and technology, we transform bold ideas into real-world impact.',
      button: 'Let’s Connect',
    },
    '/meet-our-experts': {
      heading: 'Passion. Power. Results.',
      paragraph: 'Behind every successful project is a team of dedicated, skilled, and visionary minds. At the heart of our company are the people who turn ideas into impact — developers, designers, strategists.',
      button: 'Let’s Connect',
    },
    '/hire-a-developer': {
      heading: 'Scale Faster. Spend Smarter. Build Better.',
      paragraph: 'Techkel helps you quickly scale your team with top-tier, dedicated developers from India — without the hiring hassle or overhead. From startup MVPs to enterprise apps, our experts work as your own in-house team, fully aligned with your goals.',
      button: 'Hire Developer Now',
    },
  };

  // Set default values or match route
  const { heading, paragraph, button } = pageContent[path] || {
    heading: 'Crafting Digital Experiences That Drive Results',
    paragraph: 'Your ideas deserve more than code. We turn concepts into reality.',
    button: 'Let’s Connect',
  };

  return (
    <div className='home_top_part inner_banner w-100 flex-wrap'>
      <div className='row mx-auto'>
        <div className='col-md-12 col-lg-12 col-xl-5 ms-auto text-xl-start text-md-center'>
          <h4 className='fs_55 mb-0 z-1  wow fadeInUp' data-wow-delay="0.3s">{heading}</h4>
        </div>
      </div>

      <div className='row'>
        <div className='col-md-12 col-lg-12 col-xl-5 me-auto text-xl-start text-lg-start text-md-center pl_40'>
          <p className='fs_20 fw_400 mt_30 z-1  wow fadeInUp' data-wow-delay="0.3s">{paragraph}</p>
          <NavLink to="/contact-us"
            className="btn btn_primary d-inline-block mt_30 z-1 wow fadeInUp"
            data-wow-delay="0.5s"
          >
            Let’s Connect <img src={button_right_arrow} alt="Arrow" className="ml_2" />
          </NavLink>
        </div>
      </div>

      <div className='animated_video wow fadeInUp' data-wow-delay="0.3s">
        <video loop autoPlay muted>
          <source src='/assets/video/animated_video.mp4' type='video/mp4' />
        </video>
      </div>
    </div>
  );
};

export default InnerBaneer;

