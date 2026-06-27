import { FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <footer className="bg-dark text-white py-4">

      <div className="container text-center">

        <h3>Contact Me</h3>

        <p>Phone: 01028133381</p>

        <div className="fs-3">
            <a href="https://www.linkedin.com/in/yousef-ramadan-b8619a361"><FaLinkedin className="mx-2"  /></a>
        </div>
      </div>
    </footer>
  );
}

export default Contact;