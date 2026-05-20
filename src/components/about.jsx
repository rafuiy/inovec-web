import React from "react";

export const About = (props) => {
  const missions = props.data
    ? [...(props.data.Why || []), ...(props.data.Why2 || [])]
    : [];

  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="row">
          <div className="col-xs-12 col-md-6">
            <img
              src={props.data ? props.data.image : "img/about.jpg"}
              className="img-responsive img-rounded about-image"
              alt={props.data ? props.data.title : "Tentang INOC"}
            />
          </div>
          <div className="col-xs-12 col-md-6">
            <div className="about-text">
              <div className="section-title section-title-left">
                <h2>{props.data ? props.data.title : "Tentang Kami"}</h2>
              </div>
              <div className="about-summary">
                <p>{props.data ? props.data.paragraph : "loading..."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container about-cards-shell">
        <div className="row about-card-grid">
          <div className="col-xs-12 col-md-6">
            <div className="panel panel-default about-info-card">
              <div className="panel-body">
                <h3>{props.data ? props.data.visionTitle : "Visi"}</h3>
                <p>{props.data ? props.data.vision : "loading..."}</p>
              </div>
            </div>
          </div>
          <div className="col-xs-12 col-md-6">
            <div className="panel panel-default about-info-card about-mission-card">
              <div className="panel-body">
                <h3>{props.data ? props.data.missionTitle : "Misi"}</h3>
                <ul className="list-unstyled about-list about-list-compact">
                  {missions.map((d, i) => (
                    <li key={`${d}-${i}`}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
