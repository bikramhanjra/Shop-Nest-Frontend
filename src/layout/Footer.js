import { Link } from "react-router-dom";
import "../style/footer.css"

export default function Footer() {
  return (
    <div className="container-fluid bg-dark text-light">
      <footer className="row row-cols-1 row-cols-sm-2 row-cols-md-5 py-5 border-top">

        <div className="col mb-3">
          <h5>ShopNest</h5>
          <p className="text-secondary">© {new Date().getFullYear()}</p>
        </div>

        <div className="col mb-3"></div>

        <div className="col mb-3">
          <h5>Quick Links</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link to="/" className="nav-link p-0 text-secondary">
                Home
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/product" className="nav-link p-0 text-secondary">
                Products
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/contact" className="nav-link p-0 text-secondary">
                Contact
              </Link>
            </li>
          </ul>
        </div>


        <div className="col mb-3">
          <h5>Help</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link to="/contact" className="nav-link p-0 text-secondary">
                FAQs
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/contact" className="nav-link p-0 text-secondary">
                Support
              </Link>
            </li>
          </ul>
        </div>

        <div className="col mb-3">
          <h5>About</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link to="/about" className="nav-link p-0 text-secondary">
                Company
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/about" className="nav-link p-0 text-secondary">
                Careers
              </Link>
            </li>
          </ul>
        </div>

      </footer>
    </div>
  );
}