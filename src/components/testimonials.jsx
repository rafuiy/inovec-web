import React from "react";

export const Testimonials = (props) => {
  return (
    <div id="testimonials">
      <div className="container">
        <div className="section-title text-center">
          <h2>{props.data ? props.data.title : "Testimonials"}</h2>
          <p>{props.data ? props.data.paragraph : "loading..."}</p>
        </div>
        <div className="row">
          {props.data
            ? props.data.items.map((d, i) => (
                <div key={`${d.name}-${i}`} className="col-md-6">
                  <div className="testimonial">
                    {d.img ? (
                      <div className="testimonial-image">
                        {" "}
                        <img src={d.img} alt={d.name} />{" "}
                      </div>
                    ) : null}
                    <div className="testimonial-content">
                      <h4>{d.name}</h4>
                      <p>{d.text}</p>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
