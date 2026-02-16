import Ui from "../layout/Ui";
import homeimgage from "../images/model.jpg";
import { Link } from "react-router-dom";
import "../style/Home.css";
import SwipeRightAltIcon from "@mui/icons-material/SwipeRightAlt";
import StoreIcon from "@mui/icons-material/Store";
import Button from "@mui/material/Button";
import { BackIcon, ShieldCheckIcon, TruckIcon } from "../style/icon";
import Details from "./Details";
import { Box } from "@mui/material";
import SavingsOutlinedIcon from "@mui/icons-material/SavingsOutlined";
import DiscountOutlinedIcon from "@mui/icons-material/DiscountOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

export default function Home() {
  return (
    <Ui>
      <Box className="home" style={{ backgroundImage: `url(${homeimgage})` }}>
        <div className="headContainer">
          <div className="headerContainer">
            <h1>New Collection 2026</h1>
            <p>Grab great quality products</p>
            <Link to="/menu" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                endIcon={<SwipeRightAltIcon />}
                style={{
                  fontSize: "1rem",
                  borderRadius: "2rem",
                  backgroundColor: "#363737",
                  marginRight: "2rem",
                }}
              >
                Buy Now
              </Button>
            </Link>

            <Link to="/menu" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                style={{
                  fontSize: "1rem",
                  borderRadius: "2rem",
                  backgroundColor: "#363737",
                }}
                endIcon={<StoreIcon />}
              >
                View Collections
              </Button>
            </Link>
            <div className="main">
              <div className="icon">
                <TruckIcon />
                <p>Free Shipping</p>
              </div>

              <div className="icon">
                <ShieldCheckIcon />
                <p>Secure Payment</p>
              </div>

              <div className="icon">
                <BackIcon />
                <p>Easy Return</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div className="bottomheader">
            <div>
              <TruckIcon /> <h2>Free Shipping</h2>{" "}
              <p>
                Get free shipping on all orders with fast delivery, secure
                packaging, easy tracking, trusted service, no hidden fees, and a
                smooth, reliable shopping experience every time.
              </p>
            </div>
            <div>
              <SavingsOutlinedIcon /> <h2>Money Back Guarantee</h2>{" "}
              <p>
                Shop with confidence using our money back guarantee. If you are
                not satisfied, return the product easily and receive a quick,
                full refund without hassle.
              </p>
            </div>
            <div>
              <DiscountOutlinedIcon />
              <h2>Discount Offers</h2>{" "}
              <p>
                Enjoy exciting discount offers on top products with limited-time
                deals, special coupons, seasonal sales, exclusive prices, and
                extra savings on every purchase you make today.
              </p>
            </div>
            <div>
              <SupportAgentOutlinedIcon /> <h2>24/7 Support</h2>{" "}
              <p>
                Our 24/7 support team is always ready to help with quick
                responses, friendly service, expert guidance, and reliable
                assistance anytime you need help or information.
              </p>
            </div>
          </div>
        </div>
      </Box>
      <Details />
    </Ui>
  );
}
