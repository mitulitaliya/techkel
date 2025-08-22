import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import WOW from "wowjs";
import "animate.css";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import WhatWeDoBest from "./pages/WhatWeDoBest";
import WorkThatSpeaks from "./pages/WorkThatSpeaks";
import GrowWithUs from "./pages/GrowWithUs";
import WhoWeAre from "./pages/WhoWeAre";
import MeetOurExperts from "./pages/MeetOurExperts";
import HireADeveloper from "./pages/HireADeveloper";
import ContactUs from "./pages/ContactUs";
import Footer from "./components/Footer";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";

function App() {
  useEffect(() => {
    new WOW.WOW({
      live: false,
      offset: 0,
      animateClass: 'animate__animated', // required for animate.css v4
    }).init();
  }, []);

  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/what-we-do-best" element={<WhatWeDoBest />} />
          <Route path="/work-that-speaks" element={<WorkThatSpeaks />} />
          <Route path="/grow-with-us" element={<GrowWithUs />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/meet-our-experts" element={<MeetOurExperts />} />
          <Route path="/hire-a-developer" element={<HireADeveloper />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details" element={<BlogDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
