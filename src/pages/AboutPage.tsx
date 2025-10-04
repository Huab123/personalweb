import React from "react";

const AboutPage: React.FC = () => {
return (
  <div className="container-wrapper-column">
    <div className="page-container">
      <h1 className="page-title">About</h1>
        <div className="page-content">
          <p>
          </p>
        </div>
    </div>

    <div className="container-wrapper-row">
      <div className="page-container">
        <h1 className="page-title">Education</h1>
            <div className="page-content">
              <p>
                I'm currently a Senior studying Computer Science at Auburn University in Alabama. Inside of Computer Science I am also studing for Certificates in Ai & Machine Learning and Cyber Defense.
              <br />
              </p>
            </div>
        </div>
        <div className="page-container">
        <h1 className="page-title">Other</h1>
            <div className="page-content">
              <p>
                Outside of schoolwork, I am the Director/Manager of the Auburn Esports League of Legends Team, where I oversee team operations, coordinate practice schedules, manage player recruitment, and ensure smooth communication between players and coaching staff. 
                <br />
              </p>
            </div>
        </div>

      </div>
  </div>
  );
};

export default AboutPage;
