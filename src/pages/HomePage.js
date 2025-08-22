// src/components/Header.js
import React from 'react';
import AreaOfMastery from '../components/AreaOfMastery';
import Header from '../components/Header';
import HeroBaneer from '../components/Hero_banner';
import MeetTechWizards from '../components/MeetTechWizards';
import WorkProcess from '../components/WorkProcess';
import WorkThatSpeaks from '../components/WorkThatSpeaks';
import Footer from '../components/Footer';
import Servicecard from '../components/Servicecard';
import Joincard from '../components/Joincard';

const HomePage = () => {
  return (
   <div className="App">
      <HeroBaneer />
      <AreaOfMastery />
      <WorkThatSpeaks />
      <MeetTechWizards />
      {/* <WorkProcess />
      <Servicecard />
      <Joincard /> */}
      {/* Baaki components ya content yahan likhein */}
      <main>
       
      </main>
    </div>
  );
};

export default HomePage;
