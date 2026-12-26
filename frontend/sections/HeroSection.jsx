import "../style/HeroSection.css"
import Head from "../component/Head";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import myPicture from "../assets/me.jpeg";

const HeroSection = () => {
    return(
    <>
        <section id="hero" className="section">
            <div className=" container">
                <Head />
                <div className="container glass-liquid">
                    <div className="container main-container d-flex">
                       <div className="container name-container">
                            <div className="my-name-div">
                                <span className="hello">Hello, I'm </span><br/>
                                <span className="my-name">Tanvi Patel</span>
                                <span className="my-name-mobile">Tanvi</span>
                                <span className="my-name-mobile mb-3">Patel</span>
                                <span className="my-role"><h1>Software Developer</h1></span><br />
                                <div>
                                    <a href="https://github.com/TanviPatel0510" target="_blank" rel="noopener noreferrer">
                                        <FaGithub className="custom-btn mx-3" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/tanvipatel0510/" target="_blank" rel="noopener noreferrer">
                                        <FaLinkedin className="custom-btn"/>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="container image-container">
                            <img src={myPicture} alt="Tanvi Patel" className="my-image"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
    )
}

export default HeroSection;