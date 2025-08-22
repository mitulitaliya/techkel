import React from 'react';
import { useLocation } from 'react-router-dom';
import LogoMarquee from './Marquee';
import HomeTopPart from './HomeTopPart';
import WhatWedo from './WhatWeDoBest';
import InnerBaneer from './InnerBanner';

const HeroBaneer = () => {
  const location = useLocation();

  // ✅ Check if current route is exactly the homepage
  const isHomePage = location.pathname === '/';

  return (
    <section className="herobaneer_section">
      <div className="container-fluid">
        <div className="herobaneer_bg">
          {isHomePage ? (
            <>
              <HomeTopPart />
              <LogoMarquee />
              <WhatWedo />
            </>
          ) : (
            <InnerBaneer />
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBaneer;
