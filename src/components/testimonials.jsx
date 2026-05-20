import React from "react";

export const Testimonials = (props) => {
  return (
    <section id="testimonials" className="section-block section-soft">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1 text-center">
            <div className="section-title">
              <h2>{props.data ? props.data.title : "Testimonials"}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
        <div className="row section-grid">
          {props.data
            ? props.data.items.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-6">
                  <div className="panel panel-default testimonial-card">
                    <div className="panel-body">
                      <div className="media">
                        {d.img ? (
                          <div className="media-left testimonial-image">
                            <img
                              src={d.img}
                              alt={d.name}
                              className="media-object testimonial-avatar"
                            />
                          </div>
                        ) : null}
                        <div className="media-body testimonial-content">
                          <h4 className="media-heading">{d.name}</h4>
                          <p>{d.text}</p>
                        </div>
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
