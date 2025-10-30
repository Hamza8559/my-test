import './header.css'
import caller_icon from '../images/icons/caller_icon.png'
import logo from '../images/logo/Logo-Final-White.png'

function index() {
  return (
    <section className="container-fluid">
        <div className='header-flex-box'>
            <div>
                <img src={logo} alt="" className='logo'/>
            </div>
            <div className='header-link-box'>
                <ul>
                    <li><a href="">HOME</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Services</a></li>
                    <li><a href="">Why Choose us</a></li>
                    <li><a href="">Portfolio</a></li>
                    <li><a href="">Testimonials</a></li>
                    <li><a href="">Technologies</a></li>
                    <li><a href="">Contact</a></li>
                </ul>
                <div className='action-Box'>
                    <img src={caller_icon} alt="" />
                    <span>+1 (800) 826-8018</span>
                </div>
            </div>
        </div>
    </section>
  )
}

export default index