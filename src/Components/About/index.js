import React from 'react'
import './about.css'
import Button from '../../Components/button/index'

function index() {
    return (
        <>
            <section className='about-section'>
                <div className="container">
                    <div className="row">
                        <div className="col-6">
                            <h5><span>Appicoders</span> – # <span>1</span> . Mobile <br /> App & Web Development <br />Company in USA</h5>
                        </div>
                        <div className="col-6">
                            <p>
                                Welcome to Appicoders, your trusted partner for expert mobile app and web development. With over 10+ years of experience, we specialize in designing, developing, and marketing cutting-edge solutions for all major mobile platforms, including Android, iOS, and Windows. 
                            </p>
                            <Button text={"READ MORE"} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default index