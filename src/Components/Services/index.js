import React from 'react'
import './services.css'
import one from '../images/icons/1.png'
import two from '../images/icons/2.png'
import three from '../images/icons/3.png'
import four from '../images/icons/4.png'
import five from '../images/icons/5.png'
import six from '../images/icons/6.png'
import apple from '../images/00_Home_1_14.png'
import playstore from '../images/banner_11.png'
import Button from '../../Components/button/index'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image from '../images/image17.png'



function index() {
    const settings = {
        dots: false,
        infinite: true,
        arrows: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        className: "services-slider",
        centerMode: true,
        centerPadding: "60px",
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
        vertical: true,
        verticalSwiping: true,
    };
    return (
        <>
            <section className='services-section'>
                <div className="container">
                    <div className="row">
                        <div className="col-6 services-left-box">
                            <h5 className='m-0'>Our Services</h5>
                            <p>Get to know about what we’re good at.</p>
                            <div className='services-child-flex-box'>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={one} alt="" />
                                    <div>
                                        <h6>Custom Mobile Applications</h6>
                                        <span>iOS, Android and Wearable Apps</span>
                                    </div>
                                </div>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={two} alt="" />
                                    <div>
                                        <h6>Artificial Intelligence</h6>
                                        <span>Innovative AI & ML Solutions</span>
                                    </div>
                                </div>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={three} alt="" />
                                    <div>
                                        <h6>Custom Web Development</h6>
                                        <span>Robust Webs, Progressive Web Apps</span>
                                    </div>
                                </div>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={four} alt="" />
                                    <div>
                                        <h6>Blockchain Development</h6>
                                        <span>Custom Blockchain Solutions</span>
                                    </div>
                                </div>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={five} alt="" />
                                    <div>
                                        <h6>Augmented Reality</h6>
                                        <span>Futuristic AR Apps</span>
                                    </div>
                                </div>
                                <div className='services-inner-child-flex-box mt-4'>
                                    <img src={six} alt="" />
                                    <div>
                                        <h6>MVP Development</h6>
                                        <span>For Startups & Entrepreneurs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='slider-section'>
                <div className="container">
                    <div className="row">
                        <div className="col-6 slider-section-left-box">
                            <div className='sldier-tag-box'>
                                <h6>iOS Development</h6>
                                <h6>Android Development</h6>
                                <h6>UI/UX Design</h6>
                            </div>
                            <h5>Caviar - Order Food <br />Delivery</h5>
                            <p>Get Food delivered from curated lists of local restaurants right at your fingertips with Caviar. Enjoy quality dining at home and make any night a special occasion.</p>
                            <div className='sldier-tag-box-images mt-5'>
                                <img src={apple} alt="" />
                                <img src={playstore} className='mx-4' alt="" />
                            </div>
                            <div className='mt-5'>
                                <Button text={"VIEW CASE STUDY"} />
                            </div>
                        </div>
                        <div className="col-6 slider-section-right-box">
                            <Slider {...settings}>
                                <div className='slider-content'>
                                    <div>
                                        <img src={image} alt="" />
                                    </div>
                                </div>
                                <div className='slider-content'>
                                      <div>
                                        <img src={image} alt="" />
                                    </div>
                                </div>

                                <div className='slider-content'>
                                     <div>
                                        <img src={image} alt="" />
                                    </div>
                                </div>
                            </Slider>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default index