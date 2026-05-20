import React from "react";

export const Features = (props) => {
  const items = props.data ? props.data.items : [];
  const hasCenteredLastPair = items.length % 3 === 2;

  return (
    <section id="features" className="section-block section-soft">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1 text-center">
            <div className="section-title">
              <h2>{props.data ? props.data.title : "Features"}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
        <div className="row section-grid">
          {props.data
            ? items.map((d, i) => (
                <div
                  key={`${d.title}-${i}`}
                  className={`col-xs-12 col-sm-6 col-md-4${
                    hasCenteredLastPair && i === items.length - 2
                      ? " col-md-offset-2"
                      : ""
                  }`}
                >
                  <div className="panel panel-default feature-card text-center">
                    <div className="panel-body">
                      <div className="feature-icon">
                        <i className={d.icon}></i>
                      </div>
                      <h3>{d.title}</h3>
                      <p>{d.text}</p>
                    </div>
                  </div>
                </div>
              ))
            : "Loading..."}
        </div>
      </div>
    </section>
  );
};
