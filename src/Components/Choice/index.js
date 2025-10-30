import React from 'react'
import './choice.css'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import one from '../images/icons/Group24.png'

function index() {
    const settings = {
        dots: false,
        infinite: true,
        arrows: false,
        centerMode: true,
        centerPadding: "50px",
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        className: "choiceSlider",
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
    };
    return (
        <>
            <section className='choice-section'>
                <div className="container">
                    <div className="row">
                        <h5>Why Choose Us?</h5>
                        <p>
                            With our unique approach and cost-effective solutions, your business will prosper because quality is the top priority for us.
                        </p>
                        <div className="col-12">
                            <Slider {...settings}>
                                <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                 <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                 <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                 <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                 <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
                                    </div>
                                </div>
                                 <div className='slider-content'>
                                    <div>
                                        <img src={one} alt="" />
                                        <span>Professional Team</span>
                                        <p>
                                            Our mobile development company has extremely professional & expert mobileapp developers who specialize in 2D, 3D, & Isometric apps for Android, IOS, & webapp platforms.
                                        </p>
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