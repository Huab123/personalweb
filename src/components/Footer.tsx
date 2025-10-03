import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">

        {/* Contact + Social Wrapper */}
        <div className="contact-social">
          {/* Contact */}
          <div className="contact">
            <h4 className="title">Contact</h4>
            <p>Email: <a href="mailto:work.alayashu@gmail.com" className="link">work.alayashu@gmail.com</a></p>
            <p>Phone: +1 (205)401-7001</p>
          </div>

          {/* Social */}
          <div className="social">
            <h4 className="title">Social</h4>
            <div className="icons">
              <a href="https://www.instagram.com/alayashu/" target="_blank" rel="noopener noreferrer" className="link">Instagram</a>
              <a href="https://github.com/Huab123/" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
              <a href="https://www.linkedin.com/in/alayas-hu-240833206/" target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;


