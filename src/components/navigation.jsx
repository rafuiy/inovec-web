import React from "react";

export const Navigation = (props) => {
  const logoSrc = props.logo || "img/identity/logo-inoc.jpg";
  const hiddenLinks = ["Identitas", "SWOT"];

  return (
    <nav id="menu" className="navbar navbar-default navbar-fixed-top site-navbar">
      <div className="container">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle collapsed"
            data-toggle="collapse"
            data-target="#bs-example-navbar-collapse-1"
          >
            {" "}
            <span className="sr-only">Toggle navigation</span>{" "}
            <span className="icon-bar"></span>{" "}
            <span className="icon-bar"></span>{" "}
            <span className="icon-bar"></span>{" "}
          </button>
          <a className="navbar-brand page-scroll site-brand" href="#page-top">
            <img src={logoSrc} alt="Logo INOC" className="site-logo" />
            <span className="site-brand-text">
              {props.data ? props.data.brand : "INOC"}
            </span>
          </a>{" "}
        </div>

        <div
          className="collapse navbar-collapse"
          id="bs-example-navbar-collapse-1"
        >
          <ul className="nav navbar-nav navbar-right site-nav">
            {props.data
              ? props.data.links
                  .filter((link) => !hiddenLinks.includes(link.title))
                  .map((link) => (
                  <li key={link.url}>
                    <a href={link.url} className="page-scroll">
                      {link.title}
                    </a>
                  </li>
                ))
              : null}
          </ul>
        </div>
      </div>
    </nav>
  );
};
