// src/components/Header.js
/*import React from 'react'
import process_icon_1 from '../assets/images/process_icon_1.svg';
import process_icon_2 from '../assets/images/process_icon_2.svg';
import process_icon_3 from '../assets/images/process_icon_3.svg';
import process_icon_4 from '../assets/images/process_icon_4.svg';
import process_icon_5 from '../assets/images/process_icon_5.svg';
import process_icon_6 from '../assets/images/process_icon_6.svg';

import { useEffect } from 'react';


const WorkProcess = () => {
   useEffect(() => {
  document.documentElement.style.scrollPaddingTop = '120px';
  document.documentElement.style.scrollBehavior = 'smooth';
}, []);
  return (
    <section className='work_process px_14'>
      <div className='grey_box'>
         <div className='container'>
            <div className='row'>
               <div className='col-md-10 text-center mx-auto'>
                  <h4 className='headding'>Not Just a Process — A Partnership That Delivers</h4>
                  <p className='mt_30'>We believe that great work doesn't start with tools or technology — it starts with trust, strategy, and people. Our process is built around collaboration, transparency, and purpose. Every phase is designed to bring clarity, creativity, and impact. We don’t just deliver projects — we craft experiences and long-term value.</p>
               </div>
            </div>
            <div className='row mt_80'>
                        <div className='col-md-4  border-start '>
                           <ul className='work_categorys h-100'>
                              <li><a href='#discover' className='active'>01 Discover & Define</a></li>
                              <li><a href='#strategy' className=''>02 Strategize & Plan</a></li>
                              <li><a href='#design' className=''>03 Design With Empathy</a></li>
                              <li><a href='#build' className=''>04 Build With Precision</a></li>
                              <li><a href='#test' className=''>05 Test, Refine & Launch</a></li>
                              <li><a href='#support' className=''>06 Support & Grow</a></li>
                           </ul>
                        </div>
                        <div className='col-md-8'>
                          <div className='h-100'>
                                 <div className='white_card mb_80'>
                                    <div id="discover"className='icon'><img src={process_icon_1} className="w-auto" /></div>
                                    <h5>Understanding Before Building</h5>
                                    <p>We begin with deep discovery. Through client workshops, stakeholder interviews, and user research, we dig into the heart of your goals. We uncover what drives your business, who your users are, and what challenges we’re solving. No assumptions — only insights.</p>
                                 </div>
                                 <div className='white_card mb_80'>
                                    <div id="strategy"className='icon'><img src={process_icon_2} className="w-auto" /></div>
                                    <h5>Designing the Blueprint for Success</h5>
                                    <p>Once we understand your needs, we craft a smart, scalable strategy. From user journeys to technical architecture, every detail is mapped out. We align timelines, define deliverables, and set measurable goals — so nothing is left to chance.</p>
                                 </div>
                                 <div className='white_card mb_80'>
                                    <div id="design" className='icon'><img src={process_icon_3} className="w-auto" /></div>
                                    <h5>Human-Centered. Purpose-Driven.</h5>
                                    <p>Our design philosophy balances beauty with usability. Every screen, interaction, and visual element is created to resonate with users and elevate your brand. We design prototypes, test concepts, and refine with your feedback — until it feels just right</p>
                                 </div>
                                 <div className='white_card mb_80'>
                                    <div id="build" className='icon'><img src={process_icon_4} className="w-auto" /></div>
                                    <h5>Clean Code. Scalable Solutions.</h5>
                                    <p>Our engineering team brings the designs to life using cutting-edge tools and best practices. We focus on performance, responsiveness, and flexibility. Whether it’s a website, web app, or mobile platform — we build systems that scale with you.</p>
                                 </div>
                                 <div className='white_card mb_80'>
                                    <div id="test" className='icon'><img src={process_icon_5} className="w-auto" /></div>
                                    <h5>No Surprises — Only Quality.</h5>
                                    <p>We test across devices, browsers, and scenarios to ensure a flawless experience. From functional QA to user testing, we fine-tune every detail before launch. And when it’s ready, we help you launch with confidence and clarity.</p>
                                 </div>
                                 <div className='white_card'>
                                    <div id="support" className='icon'><img src={process_icon_6} className="w-auto" /></div>
                                    <h5>More Than Delivery — A Long-Term Partnership</h5>
                                    <p>We stay by your side even after the launch. Our team monitors, maintains, and improves your solution based on real user data. We optimize performance, enhance features, and help you scale your digital presence as your business grows.</p>
                                 </div>
                          </div>
                        </div>
                     </div>
         </div>
      </div>
    </section>
  );
};

export default WorkProcess;*/
import React, { useEffect } from 'react';
import process_icon_1 from '../assets/images/process_icon_1.svg';
import process_icon_2 from '../assets/images/process_icon_2.svg';
import process_icon_3 from '../assets/images/process_icon_3.svg';
import process_icon_4 from '../assets/images/process_icon_4.svg';
import process_icon_5 from '../assets/images/process_icon_5.svg';
import process_icon_6 from '../assets/images/process_icon_6.svg';

const WorkProcess = () => {
  useEffect(() => {
    const handleOffsetScroll = (e) => {
      const targetId = e.target.getAttribute('href')?.replace('#', '');
      const targetElement = document.getElementById(targetId);
      const scrollContainer = document.querySelector('.right-pane');

      if (targetElement && scrollContainer) {
        e.preventDefault();
        const yOffset = -50; // adjust for padding/margin if needed
        const elementTop = targetElement.getBoundingClientRect().top;
        const containerTop = scrollContainer.getBoundingClientRect().top;
        const scrollY = elementTop - containerTop + scrollContainer.scrollTop + yOffset;

        scrollContainer.scrollTo({
          top: scrollY,
          behavior: 'smooth',
        });
      }
    };

    const links = document.querySelectorAll('.work_categorys a');
    links.forEach((link) => link.addEventListener('click', handleOffsetScroll));

    return () => {
      links.forEach((link) => link.removeEventListener('click', handleOffsetScroll));
    };
  }, []);

  return (
    <section className="work_process px_14">
      <div className="grey_box">
        <div className="container">
          <div className="row">
            <div className="col-md-10 text-center mx-auto">
              <h4 className="headding">Not Just a Process — A Partnership That Delivers</h4>
              <p className="mt_30">
                We believe that great work doesn't start with tools or technology — it starts with
                trust, strategy, and people. Our process is built around collaboration, transparency,
                and purpose. Every phase is designed to bring clarity, creativity, and impact.
              </p>
            </div>
          </div>

          <div className="row mt_80">
            <div className="col-md-4 border-start">
              <ul className="work_categorys h-100">
                <li><a href="#discover"className='active'>01 Discover & Define</a></li>
                <li><a href="#strategy">02 Strategize & Plan</a></li>
                <li><a href="#design">03 Design With Empathy</a></li>
                <li><a href="#build">04 Build With Precision</a></li>
                <li><a href="#test">05 Test, Refine & Launch</a></li>
                <li><a href="#support">06 Support & Grow</a></li>
              </ul>
            </div>

            <div className="col-md-8 right-pane">
              <div className="white_card mb_80" id="discover">
                <div className="icon"><img src={process_icon_1} alt="Discover" /></div>
                <h5>Understanding Before Building</h5>
                 <p>We begin with deep discovery. Through client workshops, stakeholder interviews, and user research, we dig into the heart of your goals. We uncover what drives your business, who your users are, and what challenges we’re solving. No assumptions — only insights.</p>
              </div>

              <div className="white_card mb_80" id="strategy">
                <div className="icon"><img src={process_icon_2} alt="Strategy" /></div>
                <h5>Designing the Blueprint for Success</h5>
               <p>Once we understand your needs, we craft a smart, scalable strategy. From user journeys to technical architecture, every detail is mapped out. We align timelines, define deliverables, and set measurable goals — so nothing is left to chance.</p>
              </div>

              <div className="white_card mb_80" id="design">
                <div className="icon"><img src={process_icon_3} alt="Design" /></div>
                 <h5>Human-Centered. Purpose-Driven.</h5>
                <p>Our design philosophy balances beauty with usability. Every screen, interaction, and visual element is created to resonate with users and elevate your brand. We design prototypes, test concepts, and refine with your feedback — until it feels just right</p>
                                 
              </div>

              <div className="white_card mb_80" id="build">
                <div className="icon"><img src={process_icon_4} alt="Build" /></div>
              <h5>Clean Code. Scalable Solutions.</h5>
            <p>Our engineering team brings the designs to life using cutting-edge tools and best practices. We focus on performance, responsiveness, and flexibility. Whether it’s a website, web app, or mobile platform — we build systems that scale with you.</p>
              </div>

              <div className="white_card mb_80" id="test">
                <div className="icon"><img src={process_icon_5} alt="Test" /></div>
                 <h5>No Surprises — Only Quality.</h5>
               <p>We test across devices, browsers, and scenarios to ensure a flawless experience. From functional QA to user testing, we fine-tune every detail before launch. And when it’s ready, we help you launch with confidence and clarity.</p>
              </div>

              <div className="white_card" id="support">
                <div className="icon"><img src={process_icon_6} alt="Support" /></div>
                 <h5>More Than Delivery — A Long-Term Partnership</h5>
                 <p>We stay by your side even after the launch. Our team monitors, maintains, and improves your solution based on real user data. We optimize performance, enhance features, and help you scale your digital presence as your business grows.</p>
                                 
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;




