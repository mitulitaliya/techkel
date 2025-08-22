import React from 'react';
import Servicecard from './Servicecard';
import coure_services_1 from '../assets/images/coure_services_1.svg';
import coure_services_2 from '../assets/images/coure_services_2.svg';
import coure_services_3 from '../assets/images/coure_services_3.svg';
import coure_services_4 from '../assets/images/coure_services_4.svg';
import coure_services_5 from '../assets/images/coure_services_5.svg';
import coure_services_6 from '../assets/images/coure_services_6.svg';

const servicesData = [
  {
     icon: coure_services_1,
    title: 'UI/UX Design',
    subtitle: 'Designs That Delight and Convert',
    points: [
      'User Research & Wireframing',
      'High-Fidelity Prototyping',
      'UI Kits & Design Systems',
      'Usability Testing',
    ],
  },
  {
    icon: coure_services_2,
    title: 'Web Design & Development',
    subtitle: 'Modern, Responsive & User-Centric',
    points: [
      'Custom UI/UX Design',
      'Responsive Web Development',
      'CMS Integration (WordPress, Webflow)',
      'SEO Optimization',
    ],
  },
  {
    icon: coure_services_3,
    title: 'Mobile App Development',
    subtitle: 'Power in Your Palm',
    points: [
      'Android & iOS Apps',
      'Cross-Platform Solutions ',
      'App Store Deployment',
      'Ongoing Support & Maintenance',
    ],
  },
  {
    icon: coure_services_4,
    title: 'Custom Software Development',
    subtitle: 'Tailor-Made for Your Business',
    points: [
      'Enterprise Web Applications',
      'CRM & ERP Solutions',
      'API Development & Integration',
      'Cloud-Based Solutions',
    ],
  },
  {
    icon: coure_services_5,
    title: 'Digital Marketing & Branding',
    subtitle: 'Fuel Your Growth Online',
    points: [
      'Brand Identity Design',
      'SEO & SEM',
      'Social Media Campaigns',
      'Content & Email Marketing',
    ],
  },
  {
    icon: coure_services_6,
    title: 'IT Consulting & Support',
    subtitle: 'Smart Advice. Reliable Support.',
    points: [
      'Technology Roadmapping',
      'Infrastructure Setup',
      'Security & Compliance',
      '24/7 Technical Support',
    ],
  },
];

const OurCoreServices = () => {
  return (
    <div className='our_coure_service py_100'>
        <div className='container'>
            <div className='row'>
                <div className='col-md-12'>
                    <h4 className='headding'>Our Core Services</h4>
                </div>
            </div>
            <div className="row mt_20">
                {servicesData.map((service, index) => (
                    <div className="col-md-6 col-xl-4 col-lg-4 my_20" key={index}>
                    <Servicecard
                        icon={service.icon}
                        title={service.title}
                        subtitle={service.subtitle}
                        points={service.points}
                    />
                    </div>
                ))}
            </div>
        </div>
    </div>
 
  );
};

export default OurCoreServices;
