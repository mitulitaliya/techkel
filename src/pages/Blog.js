import React from 'react';
import BlogAIImage from '../assets/images/blog_ai.png';
import Blog1Image from '../assets/images/blog-1.png';
import Blog2Image from '../assets/images/blog-2.png';
import Blog3Image from '../assets/images/blog3.png';
import Future1Image from '../assets/images/future-1.png';
import Future2Image from '../assets/images/future-2.png';
import Future3Image from '../assets/images/future-3.png';
import Future4Image from '../assets/images/future-4.png';
import Future5Image from '../assets/images/future-5.png';
import Future6Image from '../assets/images/future-6.png';
import Future7Image from '../assets/images/future-7.png';
import Future8Image from '../assets/images/future-8.png';
import "../assets/scss/component/_blog.scss"
import LetsBuildCTA from "../components/Let'sBuildCTA";


const Blog = () => {
    return (
        <>
        <section className="blog-section contact_form">
            <div className="container-fluid">
                <div className="blog-section-bg pt_104 px_44 pb_50">
                    <div className="row">
                        <div className="col-12">
                            <h2 className={'fs_56 mb_50'}>Discover Our latest News </h2>
                        </div>
                        <div className="col-lg-7">
                            <div className="blog-details big-section">
                                <div className="img-wrapper mb_40">
                                    <img className={'img-fluid'} src={BlogAIImage} alt=""/>
                                </div>
                                <div className="content">
                                    <h6 className={'fs_20 fw_400 mb_30'}>Artificial Intelligence</h6>
                                    <h4 className={'fs_32 fw_500 mb_30'}>Harnessing Artificial Intelligence to Revolutionize Workflow Automation and Drive Smarter Business Decisions</h4>
                                    <p className={'upload-details fs_16 fw_500 '}> Olivia Thompson <span/> Aug 10, 2025</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="blog-details d-flex align-items-center mb_24 small-section">
                                <div className="img-wrapper">
                                    <img className={'img-fluid'} src={Blog1Image} alt=""/>
                                </div>
                                <div className="content">
                                    <h6 className={'fs_14 fw_400 mb_30'}>Cloud Computing</h6>
                                    <h4 className={'fs_16 fw_500 mb_30'}>Cloud Transformation Roadmap: How Businesses Can Achieve Scalability, Security, and Cost Efficiency in 2025</h4>
                                    <p className={'upload-details fs_12 fw_400 mb-0'}> James Carter <span/> Aug 12, 2025</p>
                                </div>
                            </div>

                            <div className="blog-details d-flex align-items-center mb_24 small-section">
                                <div className="img-wrapper">
                                    <img className={'img-fluid'} src={Blog2Image} alt=""/>
                                </div>
                                <div className="content">
                                    <h6 className={'fs_14 fw_400 mb_30'}>Cybersecurity</h6>
                                    <h4 className={'fs_16 fw_500 mb_30'}>Building a Resilient Cybersecurity Framework to Protect Your Organization from Advanced Threats and Data Breaches</h4>
                                    <p className={'upload-details fs_12 fw_400 mb-0'}> Daniel Smith <span/> Aug 08, 2025</p>
                                </div>
                            </div>

                            <div className="blog-details d-flex align-items-center small-section">
                                <div className="img-wrapper">
                                    <img className={'img-fluid'} src={Blog3Image} alt=""/>
                                </div>
                                <div className="content">
                                    <h6 className={'fs_14 fw_400 mb_30'}>Web Development</h6>
                                    <h4 className={'fs_16 fw_500 mb_30'}>From Monolithic to Microservices: Modern Web Development Strategies for High-Performance Applications</h4>
                                    <p className={'upload-details fs_12 fw_400 mb-0'}> Emily Johnson <span/> Aug 06, 2025</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
            <section className={'power-the-future py_100'}>
                <div className="container">
                    <div className="row gy-5">
                        <div className="col-12">
                            <h2 className={'headding text-center mx-auto'}>Insights, Innovations, and IT Trends That Power the Future</h2>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future1Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Data Analytics</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Unlocking the Power of Big Data: Turning Complex Datasets into Actionable Insights for Competitive Advantage</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Michael Roberts<span />Aug 04, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future2Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>IT Strategy</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Future-Proofing Your Business IT Infrastructure to Thrive in an Ever-Changing Digital Landscape </h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Sarah Williams<span />Aug 02, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future3Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Cybersecurity</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Strengthening Your Cybersecurity Posture to Defend Against Next-Generation Threats</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>David Anderson<span />Aug 05, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future4Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Cloud Computing</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Maximizing Scalability and Security Through Hybrid Cloud Architecture in 2025</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Mark Johnson<span />Aug 09, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future5Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Cybersecurity</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Implementing Zero Trust Security to Protect Your Business from Evolving Cyber Threats</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Laura Mitchell<span />Aug 07, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future6Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Artificial Intelligence</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Using AI-Driven Analytics to Gain Competitive Insights and Improve Decision-Making</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>William Parker<span />Aug 05, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future7Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Data Analytics</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Building a Data-First Culture to Unlock Insights and Drive Business Growth</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Emma Richardson<span />Aug 03, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="power-gradient-box">
                                <div className="power-content-box">
                                    <div className="content-box position-relative h-100">
                                        <img className={'img-fluid'} src={Future8Image} alt=""/>

                                        <div className="content">
                                            <h6 className={'fs_16 fw_400 lh-1 text-white mb_24'}>Web Development</h6>
                                            <h5 className={'fs_20 fw_500 text-white mb_24'}>Adopting Headless CMS for Faster, More Flexible Digital Experiences</h5>
                                            <p className={'fs_12 fw_400 d-flex align-items-center text-white mb-0 lh-1'}>Daniel Cooper<span />Aug 01, 2025</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <LetsBuildCTA />
                </div>
            </section>
            </>
    );
};

export default Blog;
