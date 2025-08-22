// src/components/Header.js
import React from 'react'
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import eyese_logo from '../assets/images/eyese_logo.png';
import project1 from '../assets/images/project_1.png';
import Work from './Work';


const WorkThatSpeaks = () => {
  return (
    <section className='work_that_speaks py_100'>
      <div className='container'>
         <div className='row'>
            <div className='col-md-10'>
               <h4 className='headding wow fadeInUp'>Work That Speaks</h4>
               <p className='mt_30 wow fadeInUp'>At Techkel, we believe that the best way to earn trust is to deliver results—and our work speaks volumes. Each project in our portfolio is more than just a deployment—it's a story of innovation, problem-solving, and digital transformation. Whether it's a fast-scaling startup or an established enterprise, we’ve partnered with clients across industries to build meaningful digital experiences that drive measurable impact.</p>
            </div>
         </div>
         <div className='row mt_80'>
            <div className='col-md-4  border-start '>
               <ul className='work_categorys h-100'>
                  <li><a href='#' className='active wow fadeInUp' data-wow-delay="0.3s">eCommerce Solutions</a></li>
                  <li><a href='#' className='wow fadeInUp' data-wow-delay="0.5s">Enterprise Web Portals</a></li>
                  <li><a href='#' className='wow fadeInUp'data-wow-delay="0.6s">SaaS Platforms</a></li>
                  <li><a href='#' className='wow fadeInUp' data-wow-delay="0.7s">AI-Powered Apps</a></li>
                  <li><a href='#' className='wow fadeInUp' data-wow-delay="0.8s">Mobile Apps</a></li>
                  <li><a href='#' className='wow fadeInUp' data-wow-delay="0.9s">Custom APIs & Integrations</a></li>
               </ul>
            </div>
            <div className='col-md-8 wow fadeInUp'>
               <div className='h-100'>
                   <Work/>
               <div className='text-center w-100'><a href='#' className='btn btn_primary d-inline-flex mx-auto mt_30'>Show More <img src={button_right_arrow} alt="Techkel Logo" className="ml_2" /></a></div>
               </div>
             
            </div>
         </div>
      </div>
    </section>
  );
};

export default WorkThatSpeaks;


