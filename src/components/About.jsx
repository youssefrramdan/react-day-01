function About() {
  return (
    <section className="container py-5">

      <div className="row align-items-center">

        <div className="col-md-6">
          <h2 className="fw-bold mb-4">
            About Me
          </h2>

          <p>
            I'm a Frontend Developer passionate about
            building modern and responsive web applications.
          </p>

          <p>
            I enjoy working with React, Bootstrap and
            JavaScript to create beautiful user interfaces.
          </p>

          <a
            href="/MahmoudAhmedEnanyCV.pdf"
            download
            className="btn btn-dark"
          >
            Download Resume
          </a>

        </div>

        <div className="col-md-6 text-center">
          <img
            src="/cover-img2.jpg"
            alt="about"
            className="img-fluid rounded"
            style={{ maxHeight: "300px" }}
          />
        </div>

      </div>

    </section>
  );
}

export default About;