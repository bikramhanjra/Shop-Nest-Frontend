import api from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { setProduct } from "../redux/product/productSlice";
import "../style/Product.css";
import Cart from "./Cart";
import { addCartItem, fetchCart } from "../redux/cart/cartItemSlice";
import { setOpen } from "../redux/cart/drawerSlice";
import { useNavigate, useLocation } from "react-router-dom";

export default function Product() {
  const product = useSelector((state) => state.product.product);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isProductPage = location.pathname === "/product";

  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    async function getProduct() {
      try {
        const res = await api.get("/product");
        dispatch(setProduct(res.data.data));
        dispatch(fetchCart());
      } catch (error) {
        console.log(error);
      }
    }
    getProduct();
  }, [dispatch]);

  const handleCart = (value, item) => {
    dispatch(setOpen(value));
    dispatch(
      addCartItem({
        productId: item._id,
        title: item.title,
        price: item.price,
        image: item.image,
        qty: item.qty,
      }),
    );
  };

  const visibleProducts = isProductPage
    ? product.slice(0, visibleCount)
    : product.slice(0, 8);

  return (
    <>
      <div className="product-main">
        <h1>{isProductPage ? "All Products" : "Our Products"}</h1>

        <div className="card-container">
          {visibleProducts.map((item) => (
            <div className="card" key={item._id}>
              <img src={item.image} alt={item.title} />

              <div className="card-body">
                <h5>{item.title}</h5>
                <p>{item.description}</p>
                <h6>₹{item.price}</h6>

                <button className="btn" onClick={() => handleCart(true, item)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          className="buttom"
          style={{ textAlign: "center", marginTop: "20px" }}
        >
          {!isProductPage && product.length > 8 && (
            <button className="btn" onClick={() => navigate("/product")}>
              View All
            </button>
          )}

          {isProductPage && visibleCount < product.length && (
            <button
              className="btn"
              onClick={() => setVisibleCount(visibleCount + 8)}
            >
              View More
            </button>
          )}
        </div>
      </div>

      <Cart />
    </>
  );
}
