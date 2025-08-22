import React from 'react';

const PricingPlans = ({ icon, title, subtitle, points }) => {
  return (
    <section className='hiring_developer py_100'>
        <div className='container'>
            <div className='row'>
                <div className='col-md-8 text-center mx-auto'>
                    <h4 className='headding'>Hiring Plans at Techkel</h4>
                    <p className='mt_30'>Choose a plan that fits your workflow, timeline, and budget. All plans include developer onboarding, project setup support, and NDA/IP protection.</p>
                </div>
            </div>
            <div className='row mt_70'>
                <div className='col-md-12'>
                    <div className='mobile_plans'>
                    <div className='d-flex justify-content-end align-items-end mobile_plans_width'>
                        <div className='col-md-3'>
                            <div className='plan_catgory'>
                                <div className='category'>Duration</div>
                                <div className='category'>Communication</div>
                                <div className='category'>Methodology</div>
                                <div className='category'>Recommended For</div>
                                <div className='category'>Scope Changes</div>
                                <div className='category'>Team Access</div>
                                <div className='category'>Project Tracker:</div>
                                <div className='category'>Developer Engagement: </div>
                                <div className='category'>We Can Start In:</div>
                                <div className='category'>Billing Model</div>
                                <div className='category'>Cost</div>
                            </div>
                        </div>
                        <div className='col-md-9'>
                            <div className='plan_cards d-flex'>
                                <div className='plan_1 col-md-4'>
                                    <h5>Full-Time Hiring</h5>
                                    <p  className='mt_22'> Best for: Ongoing Product Development & Long-Term Engagements</p>
                                        <div className='plan_catgory text-center'>
                                            <div className='category'>8 Hours/Day, 160 Hours/Month</div>
                                            <div className='category'>Zoom, MS Teams, Email, Skype</div>
                                            <div className='category'>Agile</div>
                                            <div className='category'>Full-cycle product Development</div>
                                            <div className='category'>Direct communication</div>
                                            <div className='category'>Highly Flexible</div>
                                            <div className='category'>Jira, Basecamp, Asana</div>
                                            <div className='category'>Dedicated Developers / Team</div>
                                            <div className='category'>1 Day</div>
                                            <div className='category'>Monthly Fixed Fee</div>
                                            <div className='category'>$16/hr</div>
                                        </div>
                                </div>
                                <div className='plan_2 col-md-4'>
                                    <h5>Hourly Hiring</h5>
                                    <p  className='mt_22'> Best for: Support, <br /> Bug Fixes,and  <br />Small Enhancements</p>

                                    <div className='plan_catgory text-center'>
                                            <div className='category'>As per task/hour requirement</div>
                                            <div className='category'>Email, Skype</div>
                                            <div className='category'>Hybrid (Agile + On-Demand)</div>
                                            <div className='category'>Maintenance, updates, consulting</div>
                                            <div className='category'>Fully Flexible</div>
                                            <div className='category'>On-demand developer availability</div>
                                            <div className='category'>Basecamp</div>
                                            <div className='category'>Hourly</div>
                                            <div className='category'>2 to 3 Days</div>
                                            <div className='category'>Pay-as-you-go (hourly basis)</div>
                                            <div className='category'>$18/hr</div>
                                        </div>

                                </div>
                                <div className='plan_3 col-md-4'>
                                    <h5>Project-Based Hiring</h5>
                                    <p className='mt_22'> Small to Medium-Sized<br/> Projects with Defined <br/>Scope</p>
                                    <div className='plan_catgory text-center'>
                                            <div className='category'>Fixed Timeline (milestone-based)</div>
                                            <div className='category'>Email, Skype, Zoom, MS Teams</div>
                                            <div className='category'>Waterfall or Agile</div>
                                            <div className='category'>Websites, mobile apps, MVPs</div>
                                            <div className='category'>Fixed after project agreement</div>
                                            <div className='category'> Managed by Techkel Project Lead</div>
                                            <div className='category'>Basecamp</div>
                                            <div className='category'> Full-time / Project-Based</div>
                                            <div className='category'> 2 Days</div>
                                            <div className='category'> Milestone/Project Fixed Price</div>
                                            <div className='category'>$1K to $5K Minimum Per Project</div>
                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default PricingPlans;
