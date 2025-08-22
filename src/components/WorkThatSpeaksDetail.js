/*import React, { useEffect, useRef, useState } from "react";
import Work from "./Work";

const WorkThatSpeaksDetail = () => {
  const sectionRef = useRef(null);
  const [scrolledClass, setScrolledClass] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Distance scrolled past top of section
          const scrollOffset = window.scrollY - sectionRef.current.offsetTop;
          setScrolledClass(scrollOffset > 60);
        } else {
          setScrolledClass(false);
        }
      },
      {
        threshold: [0, 0.5, 1], // triggers at multiple points
      }
    );

    observer.observe(sectionRef.current);

    const handleScroll = () => {
      if (!sectionRef.current) return;
      if (window.scrollY - sectionRef.current.offsetTop > 60) {
        setScrolledClass(true);
      } else {
        setScrolledClass(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`work_that_speaks py_100 ${scrolledClass ? "scrolled-class" : ""}`}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-10">
            <h4 className="headding">Work That Speaks</h4>
            <p className="mt_30">
              At Techkel, we believe that the best way to earn trust is to deliver results—and our
              work speaks volumes. Each project in our portfolio is more than just a deployment—it's
              a story of innovation, problem-solving, and digital transformation. Whether it's a
              fast-scaling startup or an established enterprise, we’ve partnered with clients across
              industries to build meaningful digital experiences that drive measurable impact.
            </p>
          </div>
        </div>
        <div className="">
         <div className="row mt_80 project_section">
          <div className="col-md-4 border-start">
            <ul className="work_categorys h-100">
              <li><a href="#" className="active">eCommerce Solutions</a></li>
              <li><a href="#">Enterprise Web Portals</a></li>
              <li><a href="#">SaaS Platforms</a></li>
              <li><a href="#">AI-Powered Apps</a></li>
              <li><a href="#">Mobile Apps</a></li>
              <li><a href="#">Custom APIs & Integrations</a></li>
            </ul>
          </div>
          <div className="col-md-8">
            <div className="h-100 gap_100 d-flex flex-column">
              <Work />
              <Work />
              <Work />
              <Work />
              <Work />
            </div>
          </div>
         </div>
        </div>
        
      </div>
    </section>
  );
};

export default WorkThatSpeaksDetail;*/



import React, { useEffect, useRef, useState } from "react";
import Work from "./Work";

const WorkThatSpeaksDetail = () => {
  const sectionRef = useRef(null);
  const [scrolledClass, setScrolledClass] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrollOffset = window.scrollY - sectionRef.current.offsetTop;
      setScrolledClass(scrollOffset > 60);
    };

    handleScroll(); // check on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="work_that_speaks py_100">
      <div className="container">
        <div className="row">
          <div className="col-md-10">
            <h4 className="headding">Work That Speaks</h4>
            <p className="mt_30">
              At Techkel, we believe that the best way to earn trust is to deliver results—and our
              work speaks volumes. Each project in our portfolio is more than just a deployment—it's
              a story of innovation, problem-solving, and digital transformation.
            </p>
          </div>
        </div>

        <div className="row mt_80 project_section">
          {/* Left side categories with scroll-based class */}
          <div className={`col-md-4 border-start`}>
            <ul className={`work_categorys h-100 ${scrolledClass ? "scrolled" : ""}`}>
              <li><a href="#ecommerce" className="active">eCommerce Solutions</a></li>
              <li><a href="#">Enterprise Web Portals</a></li>
              <li><a href="#">SaaS Platforms</a></li>
              <li><a href="#">AI-Powered Apps</a></li>
              <li><a href="#">Mobile Apps</a></li>
              <li><a href="#">Custom APIs & Integrations</a></li>
            </ul>
          </div>

          {/* Right side content */}
          <div className="col-md-8">
            <div className="h-100 gap_100 d-flex flex-column">
              <Work />
              <Work />
              <Work />
              <Work />
              <Work />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkThatSpeaksDetail;
