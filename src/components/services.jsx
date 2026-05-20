import React from "react";

export const Services = (props) => {
  return (
    <section id="services" className="section-block section-soft">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1 text-center">
            <div className="section-title">
              <h2>{props.data ? props.data.title : "Layanan Kami"}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
        <div className="row section-grid">
          {props.data
            ? props.data.items.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-sm-6 col-md-3">
                  <div className="panel panel-default service-card text-center">
                    <div className="panel-body">
                      <div className="service-icon">
                        <i className={d.icon}></i>
                      </div>
                      <div className="service-desc">
                        <h3>{d.name}</h3>
                        <p>{d.text}</p>
                      </div>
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
