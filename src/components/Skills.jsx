function Skills() {
  return (
    <section className="skills-section py-5">

      <div className="container">

        <h2 className="text-center text-white mb-5">
          Skills
        </h2>

        <p className="text-white">HTML</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{ width: "90%" }}>
          </div>
        </div>

        <p className="text-white">CSS</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{ width: "85%" }}>
          </div>
        </div>

        <p className="text-white">JavaScript</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{ width: "80%" }}>
          </div>
        </div>

        <p className="text-white">React</p>
        <div className="progress mb-3">
          <div className="progress-bar" style={{ width: "75%" }}>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;