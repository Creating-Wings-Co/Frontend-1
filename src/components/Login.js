//this is the React login page component for sending the user into the Google/Auth0 login flow


import { Component } from "react";
import { Link } from "react-router-dom";

import "./dummy1_login.css";
import { withRouter } from "./withRouter";



//------------------------------------------------------------------------

//gets the auth backend URL from a react environment variable
const AUTH_BASE = process.env.REACT_APP_AUTH_BACKEND_URL;   

//whe called, redirects browser to backend auth route
const loginWithGoogle = () => {
    window.location.assign(
        `${AUTH_BASE}/auth/login?connection=google-oauth2&returnTo=${encodeURIComponent("/post-login")}` //redirect to post-login route 
        // after successful login, which will handle the logic of checking if user exists and redirecting to appropriate page

    );
}

// ----------------------------------------------------------------------


//defines the login page as a React class component
class Login extends Component {
    handleLogin = (e) => {              
        e.preventDefault();
        // Legacy username/password flow (can be removed later)
        window.location.href = "https://www.creatingwings.org/";
    };

    render() {
        return (
            <div className="login-container">
                <div className="login-form">
                    <img src="/logo.png" alt="Logo" className="login-logo" />
                    <h2>Login</h2>

                    <form onSubmit={this.handleLogin}>
                    {/*
                    
                        <label className="field-label">Username</label>
                        <input
                            type="text"
                            name="username"
                            required
                        />

                       
                        <label className="field-label">Password</label>

                        <input
                            type="password"
                            name="password"
                            required
                        />
                    */}
                    
                        {/* <div className="forgot-password">
                            <a href="#">Forgot password?</a>
                        </div> */}
                        


                        {/* <button type="submit">Login</button> */}
                    </form>

                    {/*<div className="or-divider">OR</div>*/}

                    

                    {/* Google Login Button */}
                    <button className="google-login-button" onClick={loginWithGoogle}>
                    <img src="/Google_logo.svn.png" alt="Google" className="google-icon" />
                    <span>Continue with Google</span>
                    </button>
                    
                     {/* <div className="link-text">
                        New user? <Link to="/register">Click here to register</Link>
                    </div> */}
                </div>
            </div>
        );
    }
}

export default withRouter(Login);
