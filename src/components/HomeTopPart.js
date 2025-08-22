import React, { useState, useEffect, useRef } from 'react';
import button_right_arrow from '../assets/images/button_right_arrow.svg';
import { Link, NavLink } from "react-router-dom";

const HomeTopPart = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const heroEl = heroRef.current;
    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseenter', () => setIsInside(true));
    heroEl.addEventListener('mouseleave', () => setIsInside(false));

    // Slow down the video playback
    const videoEl = heroEl.querySelector("video");
    if (videoEl) {
      videoEl.playbackRate = 0.4; // Half speed
    }

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseenter', () => setIsInside(true));
      heroEl.removeEventListener('mouseleave', () => setIsInside(false));
    };
  }, []);

  return (
    <div ref={heroRef} className="home_top_part w-100 position-relative">
      {isInside && (
        <div
          className="spotlight-cursor"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`
          }}
        ></div>
      )}

      <div className="row mx-auto">
        <div className="col-md-10 mx-auto text-center">
          <h4 className="fs_55 mb-0 z-1 wow fadeInUp" data-wow-delay="0.3s">
            Innovate with Us<br /> Bold Thinking Meets Brilliant Execution
          </h4>
          <p className="fs_20 fw_400 mt_30 z-1 wow fadeInUp" data-wow-delay="0.4s">
            Your ideas deserve more than code. At TechKel, we turn concepts into high-performance
            digital products through strategic innovation and engineering excellence
          </p>
           <NavLink to="/contact-us"
            className="btn btn_primary d-inline-block mt_30 z-1 wow fadeInUp"
            data-wow-delay="0.5s"
          >
            Let’s Connect <img src={button_right_arrow} alt="Arrow" className="ml_2" />
          </NavLink>
        </div>
      </div>

      <div className="animated_video wow fadeInUp" data-wow-delay="0.8s">
        <video loop autoPlay muted>
          <source src="/assets/video/animated_video.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default HomeTopPart;
