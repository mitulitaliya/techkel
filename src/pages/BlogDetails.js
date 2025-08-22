import React from 'react';
import BackIcon from '../assets/images/back.svg';
import "../assets/scss/component/_blog.scss"
import BlogAIImage from "../assets/images/blog_ai.png";
import BlogContent from "../components/BlogContent";
import Future1Image from "../assets/images/future-1.png";
import Future2Image from "../assets/images/future-2.png";
import Future3Image from "../assets/images/future-3.png";
import LetsBuildCTA from "../components/Let'sBuildCTA";
import {NavLink} from "react-router-dom";
import button_right_arrow from "../assets/images/button_right_arrow.svg";


const BlogDetails = () => {
    return (
        <>
            <section className="blog-details-header">
                <div className="container-fluid">
                    <div className="gray-box">
                        <div className="row">
                            <div className="col-12">
                                <button className={'back-btn fs_16 fw_600 mb_42'}>
                                    <img className={'img-fluid mr_4'} src={BackIcon} alt=""/>
                                    Back
                                </button>
                            </div>

                            <div className="col-12">
                                <h6 className={'fs_20 fw_300 mb_24 lh-1 mx-auto'}>Artificial Intelligence</h6>
                                <h2 className={'text-center subheading mb_30'}>Harnessing Artificial Intelligence to Revolutionize Workflow Automation and Drive Smarter Business Decisions</h2>
                                <p className={'d-flex align-items-center justify-content-center fs_20 fw_500 mb-0 pb_70'}>Olivia Thompson <span /> Aug 10, 2025</p>
                                <div className="img-wrapper mb_20">
                                    <img className={'img-fluid'} src={BlogAIImage} alt=""/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={''}>
                <BlogContent />
            </section>

            <section className={'power-the-future py_100'}>
                <div className="container">
                    <div className="row gy-5">
                        <div className="col-12">
                            <h2 className={'headding '}>Recommended Articles</h2>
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

                        <div className="col-12">
                            <div className={'text-center'}>
                                <NavLink to="/contact-us" className='btn btn_primary'>View All Articals <img src={button_right_arrow} alt="Arrow Icon" className="ml_2" /></NavLink>
                            </div>
                        </div>
                    </div>

                    <LetsBuildCTA />
                </div>
            </section>
        </>
    );
};

export default BlogDetails;
