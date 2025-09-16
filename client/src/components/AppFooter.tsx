import React from 'react';
import '../assets/css/AppFooter.css';
import {Link} from "react-router-dom";

function AppFooter() {
    return (
        <footer>
            <div className="footer-nav">
                <p>© 2024 The Story Castle Private Limited. All rights reserved.</p>
                <div className="footer-nav-div">
                    <Link to ="*">About Us</Link>
                    <Link to ="*">Contact Us</Link>
                    <Link to ="*">Directions</Link>
                    <div className="social-links">
                        <button>
                            <i className="fab fa-facebook-f"></i>
                        </button>
                        <button>
                            <i className="fab fa-instagram"></i>
                        </button>
                        <button>
                            <i className="fab fa-twitter"></i>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
export default AppFooter;


