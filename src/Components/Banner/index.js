import React from 'react';
import Header from '../Header/index';
import './banner.css';
import Slider from 'react-slick';
import Mockup from '../images/Banner/Mobile-Mockup1.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Button from '../button/index'

function Banner() {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    className: "bannerSlider",
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <section className='bannerBg'>
      <Header />
      <div className="slider-container">
        <Slider {...settings}>
          <div className='slider-content'>
            <img src={Mockup} alt="" />
            <div>
              <h5>
                Leading the Way in App <br /> Development Innovation
              </h5>
              <p>
                We build Android & iOS Mobile Apps that cater <br />all your business needs and take it on the next level.
              </p>
              <Button text={"GET A FREE QUOTE"} />
            </div>
          </div>
          <div className='slider-content'>
            <img src={Mockup} alt="" />
            <div>
              <h5>
                Leading the Way in App <br /> Development Innovation
              </h5>
              <p>
                We build Android & iOS Mobile Apps that cater <br />all your business needs and take it on the next level.
              </p>
              <Button text={"GET A FREE QUOTE"} />
            </div>
          </div>
          <div className='slider-content'>
            <img src={Mockup} alt="" />
            <div>
              <h5>
                Leading the Way in App <br /> Development Innovation
              </h5>
              <p>
                We build Android & iOS Mobile Apps that cater <br />all your business needs and take it on the next level.
              </p>
              <Button text={"GET A FREE QUOTE"} />
            </div>
          </div>
        </Slider>
      </div>
    </section>
  );
}

export default Banner;
