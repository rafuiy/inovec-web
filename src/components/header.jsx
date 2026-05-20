import React from "react";

export const Header = (props) => {
  return (
    <header id="header" className="hero-section">
      <div className="intro">
        <div className="hero-waves" aria-hidden="true">
          <span className="hero-wave hero-wave-main"></span>
          <span className="hero-wave hero-wave-mid"></span>
          <span className="hero-wave hero-wave-soft"></span>
        </div>
        <div className="hero-curves" aria-hidden="true">
          <span className="hero-curve hero-curve-one"></span>
          <span className="hero-curve hero-curve-two"></span>
          <span className="hero-curve hero-curve-three"></span>
        </div>
        <div className="container hero-container">
          <div className="row hero-shell">
            <div className="col-md-6 col-sm-12">
              <div className="hero-copy">
                <h1>{props.data ? props.data.title : "Loading"}</h1>
                <p>{props.data ? props.data.paragraph : "Loading"}</p>
              </div>
              <a
                href={props.data ? props.data.buttonLink : "#about"}
                className="btn btn-primary btn-lg page-scroll brand-btn"
              >
                {props.data ? props.data.buttonText : "Pelajari Lebih Lanjut"}
              </a>
            </div>
            <div className="col-md-6 col-sm-12">
              <div className="hero-art text-center">
                <div className="hero-illustration-wrap">
                  <img
                    src="img/hero.png"
                    alt="Ilustrasi kolaborasi digital INOC"
                    className="img-responsive hero-illustration"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
