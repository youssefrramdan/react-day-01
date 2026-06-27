function Hero() {
  return (
    <header className="hero-section d-flex align-items-center">
      <div className="container text-white">
        <h1 className="display-3 fw-bold">
          Youssef Ahmed Ramadan
        </h1>
        <h3 className="mb-3">
          Frontend Developer
        </h3>
        <p className="lead">
          I build responsive web applications
          using React and Bootstrap.
        </p>
        <button className="btn btn-light me-2">
          Contact Me
        </button>
        <button className="btn btn-outline-light">
          My Work
        </button>
      </div>
    </header>
  );
}

export default Hero;