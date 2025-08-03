// Login.jsx
import React from "react";
import "./Login.css";
import BeYouLogo from "../assets/login.png";


const Login = () => {
  

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <h2>LOGIN</h2>
          <p>How to i get started lorem ipsum dolor at?</p>

          <form className="login-form">
            {/* Username + Password */}
            <div className="input-group">
              <i className="fa fa-user"></i>
              <input type="text" placeholder="Username" required />
            </div>
            <div className="input-group">
              <i className="fa fa-lock"></i>
              <input type="password" placeholder="Password" required />
            </div>

            <button type="submit" className="login-btn">Login Now</button>

            <div className="social-login-text">Login with Others</div>

            <div className="social-btn google" >
              <i className="fab fa-google"></i> Login with <strong>Google</strong>
            </div>

            <div className="social-btn facebook">
              <i className="fab fa-facebook"></i> Login with <strong>Facebook</strong>
            </div>
          </form>
        </div>

        <div className="login-right" style={{ backgroundImage: `url(${BeYouLogo})` }}></div>
      </div>
    </div>
  );
};

export default Login;
