import { Image } from "./image";
import React from "react";

export const Gallery = (props) => {
  return (
    <section id="portfolio" className="section-block">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1 text-center">
            <div className="section-title">
              <h2>{props.data ? props.data.title : "Galeri"}</h2>
              <p>{props.data ? props.data.paragraph : "loading..."}</p>
            </div>
          </div>
        </div>
        <div className="row section-grid">
          {props.data
            ? props.data.items.map((d, i) => (
                <div
                  key={`${d.title}-${i}`}
                  className="col-sm-6 col-md-4 col-lg-4"
                >
                  <Image
                    title={d.title}
                    largeImage={d.largeImage}
                    smallImage={d.smallImage}
                  />
                </div>
              ))
            : "Loading..."}
        </div>
      </div>
    </section>
  );
};
