import { useState } from "react";
import React from "react";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export const Contact = (props) => {
  const [{ name, email, message }, setState] = useState(initialState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };

  const clearState = () => setState({ ...initialState });

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = props.data ? props.data.email : "grow@inovec.id";
    const subject = encodeURIComponent(`Permintaan informasi dari ${name}`);
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    clearState();
  };

  return (
    <div>
      <section id="contact" className="section-block">
        <div className="container">
          <div className="panel panel-default contact-shell">
            <div className="panel-body">
              <div className="row">
                <div className="col-md-8">
                  <div className="section-title section-title-left">
                    <h2>{props.data ? props.data.title : "Hubungi Kami"}</h2>
                    <p>{props.data ? props.data.paragraph : "loading..."}</p>
                  </div>
                  <form name="sentMessage" validate onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-group">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-control"
                            placeholder="Nama"
                            required
                            value={name}
                            onChange={handleChange}
                          />
                          <p className="help-block text-danger"></p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-control"
                            placeholder="Email"
                            required
                            value={email}
                            onChange={handleChange}
                          />
                          <p className="help-block text-danger"></p>
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <textarea
                        name="message"
                        id="message"
                        className="form-control"
                        rows="4"
                        placeholder="Pesan"
                        required
                        value={message}
                        onChange={handleChange}
                      ></textarea>
                      <p className="help-block text-danger"></p>
                    </div>
                    <div id="success"></div>
                    <button type="submit" className="btn btn-primary btn-lg brand-btn">
                      Kirim Pesan
                    </button>
                  </form>
                </div>
                <div className="col-md-4">
                  <div className="panel panel-default contact-info-panel">
                    <div className="panel-body">
                      <div className="contact-item">
                        <h3>Informasi Kontak</h3>
                        <p>
                          <span>
                            <i className="fa fa-map-marker"></i> Alamat
                          </span>
                          {props.data ? props.data.address : "loading"}
                        </p>
                      </div>
                      <div className="contact-item">
                        <p>
                          <span>
                            <i className="fa fa-phone"></i> Telepon
                          </span>{" "}
                          {props.data ? props.data.phone : "loading"}
                        </p>
                      </div>
                      <div className="contact-item">
                        <p>
                          <span>
                            <i className="fa fa-envelope-o"></i> Email
                          </span>{" "}
                          {props.data ? props.data.email : "loading"}
                        </p>
                      </div>
                      <div className="contact-item">
                        <p>
                          <span>
                            <i className="fa fa-globe"></i> Website
                          </span>{" "}
                          {props.data ? props.data.website : "loading"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="social text-center">
                <ul className="list-inline">
                  {props.data
                    ? props.data.socials.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.url}
                            className="social-link"
                            aria-label={item.label}
                            target={item.url.startsWith("http") ? "_blank" : undefined}
                            rel={
                              item.url.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                          >
                            <i className={item.icon}></i>
                          </a>
                        </li>
                      ))
                    : null}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div id="footer">
        <div className="container text-center">
          <p>&copy; 2026 PT Inovasi Edukasi Cerdas (INOC). All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
