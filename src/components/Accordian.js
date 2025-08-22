import React, { useState } from 'react';
import accordian_plus_icon from '../assets/images/accordian_plus_icon.svg';
import button_right_arrow from '../assets/images/button_right_arrow.svg';

const Accordian = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    {
      title: "Who We’re Looking For",
      content: `At the intersection of creativity and functionality, our UI/UX Designers craft experiences that are not only visually engaging but truly meaningful. We’re not just looking for designers — we’re looking for problem solvers who put users first, understand human behavior, and bring ideas to life through thoughtful, elegant interfaces.
You’ll be responsible for turning complex challenges into intuitive, accessible, and delightful designs. Working closely with developers, product managers, and stakeholders, you’ll help shape the user journey from wireframe to final pixel — always guided by data, empathy, and a sharp design eye.`
    },
    {
      title: "Front-End Developers who write clean, scalable code",
      content: `To create a workplace where innovation thrives, talent is nurtured, and success is shared by everyone in the team.`
    },
    {
      title: "Full Stack Engineers who build robust digital systems",
      content: `We provide a collaborative environment, growth opportunities, and the chance to work on impactful projects that make a difference.`
    },
    {
      title: "Project Managers who bring clarity and direction",
      content: `We provide a collaborative environment, growth opportunities, and the chance to work on impactful projects that make a difference.`
    },
    {
      title: "Content Creators and Marketers who tell stories that convert",
      content: `We provide a collaborative environment, growth opportunities, and the chance to work on impactful projects that make a difference.`
    },
    {
      title: "QA Engineers who ensure our work is flawless",
      content: `We provide a collaborative environment, growth opportunities, and the chance to work on impactful projects that make a difference.`
    },
  ];

  return (
    <section className="accordian container py_100">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-10">
            <h2 className="headding">Who We’re Looking For</h2>
            <p className="mt_30">
              We don't just offer jobs — we offer careers filled with purpose, challenges, and endless opportunities to learn and evolve. With us, you're not just part of a team — you're part of a culture that values creativity, rewards ideas, and empowers you to be your best self.
            </p>
          </div>

          {/* Accordion Section */}
          <div className="col-md-10 mt_40">
            {items.map((item, index) => (
              <div key={index} className="border-b">
                <button
                  className={`w-100 text-left py-3 px-4 d-flex justify-content-between align-items-center border-0 
                    ${openIndex === index ? 'bg-primary text-white active' : 'bg-light'}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="fw-bold">{item.title}</span>
                  <span className={`transition ${openIndex === index ? 'rotate-180' : ''}`}>
                    <img src={accordian_plus_icon} alt="toggle icon" />
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-3 text-muted">
                    <p>{item.content}</p>
                    <a href='#' className="btn btn_primary mt_30">
                      Join Our Team  <img src={button_right_arrow} alt="Arrow Icon" className="ml_2" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Accordian;
