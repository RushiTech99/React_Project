import Footer from "../components/Footer";
import Header from "../components/Header";
import './Aboutus.css';


function Aboutus() {
    return (
        <div>
            <Header />
            <section className="hero-aboutus">
            <div className="hero-content-aboutus">
          <h1>Discover <span className="highlight-about">BeYou</span></h1>
          <h2>A Brand that <span className="highlight2-about">Speaks You</span></h2>
            </div>
         </section>

          <section className="aboutus-section">
        <div className="aboutus-left">
        <h1><span className="underline">Who</span> <br /> <span className="underline">we</span> <br /> <span className="underline">are?</span></h1>
        <p>
          <strong>BeYou</strong> is a modern e-commerce brand offering trendy <strong>men’s and women’s clothing</strong> and <strong>accessories</strong>. 
          We help you express your unique style with fashion that’s bold, affordable, and authentically you.
        </p>
      </div>

        <div className="aboutus-center">
          <img src="aboutlogo.png" alt="Brand Logo" className="aboutus-logo" />
        </div>

         <div className="aboutus-right"></div>
        
      </section>
            
            <Footer />
        </div>

    );
};

export default Aboutus;