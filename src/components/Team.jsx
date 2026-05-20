import React from "react";

export const Team = (props) => {
  const items = props.data ? props.data.items : [];
  const hasCenteredLastPair = items.length % 3 === 2;

  return (
    <section id="team" className="section-block">
      <div className="container">
        <div className="row">
          <div className="col-md-8 col-md-offset-2 text-center">
            <div className="section-title">
              <h2>{props.data ? props.data.title : "Tim Kami"}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
        <div className="row section-grid">
          {props.data
            ? items.map((d, i) => (
                <div
                  key={`${d.name}-${i}`}
                  className={`col-md-4 col-sm-6 team${
                    hasCenteredLastPair && i === items.length - 2
                      ? " col-md-offset-2"
                      : ""
                  }`}
                >
                  <div className="thumbnail team-card text-center">
                    <div className="team-avatar" aria-hidden="true">
                      <i className="fa fa-user"></i>
                    </div>
                    <div className="caption">
                      <h4>{d.name}</h4>
                      <p>{d.job}</p>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </section>
  );
};
