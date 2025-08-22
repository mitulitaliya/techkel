// src/components/Header.js
import React from 'react';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import upload from '../assets/images/upload.svg';
import contact_us_icon_1 from '../assets/images/contact_us_icon_1.svg';
import contact_us_icon_2 from '../assets/images/contact_us_icon_2.svg';


const Header = () => {
  return (
       <section className="herobaneer_section contact_form">
      <div className="container-fluid">
        <div className="herobaneer_bg ">
          <div className='home_top_part w-100 position-relative'>
            <div className="row mx-auto">
            <div className="col-md-12 col-xl-6 col-lg-6 mx-auto text-start d-flex flex-column">
              <h4 className="fs_55 mb-0 z-1 wow fadeInUp" data-wow-delay="0.3s">
                Let’s Build Something Great Together
              </h4>
              <p className="fs_20 fw_400 mt_30 z-1 wow fadeInUp" data-wow-delay="0.4s">
              Whether you’re starting a new venture, improving an existing product, or just exploring possibilities — we’re here to help. Drop us a message, share your vision, and let’s turn your goals into reality. We respond quickly, ask the right questions, and guide you through every step with clarity and confidence.
              </p>

              <div className='w-100 d-flex z-1 mt-auto flex-wrap contact_info'>
                 <div className='col-md-5 col-12 pr_20 mt_60'>
                  <div className='conatct_detail_card'>
                    <img src={contact_us_icon_1} alt="Techkel Logo" className='mr_20' />
                    <h5 className='my_20'>Office Locations</h5>
                    <p>Techkel Technologied 1724 first floor. near housing board colony. </p>
                  </div>
                 </div>
                 <div className='col-md-5 col-12 px_20 border-start mt_60'>
                  <div className='conatct_detail_card '>
                    <img src={contact_us_icon_2} alt="Techkel Logo" className='mr_20' />
                    <h5 className='my_20'>Working Hours</h5>
                    <p>Mon – Fri: 10:00 AM to 7:00 PM EST</p>
                  </div>
                 </div>
              </div>
            </div>
            <div className='col-md-12 col-xl-6 col-lg-6 pb_60 mt-5 mt-lg-0'>
              <div className='contact_card'>
                 <h5 className='mb-0'>We’d Love to Hear From You</h5>
                 <p className='mt_16'>just real conversations with real people who care about great work.</p>

                 <form className='mt_16 d-flex w-100 flex-column'>
                    <div className="mb_30">
                      <label htmlFor="exampleInputEmail1" className="form-label">
                        Name
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                      />
                    </div>

                    <div className="mb_30">
                      <label htmlFor="exampleInputPassword1" className="form-label">
                        Email Address
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="exampleInputPassword1"
                      />
                    </div>

                    <div className="mb_30">
                      <label htmlFor="exampleInputPassword1" className="form-label">
                        How Can We Help You?
                      </label>
                      <textarea className='form-control'></textarea>
                    </div>


                    <div className="mb_30">
                      <div className='file_upload position-relative'>
                         <input type='file' />
                         <img src={upload} alt="Techkel Logo" className='mr_20' /> Upload Your Brief / Documents
                      </div>
                    </div>

                    <a href='#' className='btn btn_primary ms-auto'>Submit  <img src={button_right_arrow} alt="Techkel Logo" className='' /></a>
                    
                  </form>


              </div>
            </div>
      </div>

      <div className="animated_video wow fadeInUp" data-wow-delay="0.8s">
        <video loop autoPlay muted>
          <source src="/assets/video/animated_video.mp4" type="video/mp4" />
        </video>
      </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
