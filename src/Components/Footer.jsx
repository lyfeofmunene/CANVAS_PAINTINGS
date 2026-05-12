import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row">

          {/* ABOUT */}
          <div className="col-md-4 mb-3">
            <h5 className="text-warning">About Us</h5>
            <p>
              We provide high-quality canvas and graphite artwork at affordable prices.
            </p>
            <p>
              Our mission is to bring creativity to every home worldwide.
            </p>
          </div>

          {/* CONTACT */}
          <div className="col-md-4 mb-3">
            <h5 className="text-warning">Contact Us</h5>

            <form>
              <input
                type="email"
                placeholder="Enter your email"
                className="form-control mb-2"
              />

              <textarea
                rows="4"
                className="form-control mb-2"
                placeholder="Leave a message"
              ></textarea>

              <button className="btn btn-outline-warning w-100">
                Send Message
              </button>
            </form>
          </div>

          {/* SOCIAL */}
          <div className="col-md-4 mb-3">
            <h5 className="text-warning">Stay Connected</h5>

            <div className="d-flex gap-3 mt-3">

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaFacebook size={28} />
              </a>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaInstagram size={28} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaXTwitter size={28} />
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FaLinkedin size={28} />
              </a>

            </div>

            <p className="small mt-2">
              Follow us on social media to stay updated on new arrivals and offers.
            </p>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="text-center mt-3 border-top pt-2">
          <small>
            © {new Date().getFullYear()} Canvas Store. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;