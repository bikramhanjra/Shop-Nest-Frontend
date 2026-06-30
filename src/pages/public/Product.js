import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import "../../style/Product.css";
import { addCartItem } from "../../redux/cart/cartItemSlice";
import { setOpen } from "../../redux/cart/drawerSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { Typography } from "@mui/material";
import ProductNav from "./ProductNav";
import ProductSideBar from "./ProductSideBar";
import { setProduct, appendProduct } from "../../redux/product/productSlice";
import { fetchCart } from "../../redux/cart/cartItemSlice";
import api from "../../api/axiosInstance";
import { setPagination } from "../../redux/product/paginationSlice";

export default function Product() {
  const product = useSelector((state) => state.product.product);
  const pagination = useSelector((state) => state.pagination.pagination);
  const filter = useSelector((state) => state.productFilter.selected);
  const [category, setCategory] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isProductPage = location.pathname === "/product";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productRes = await api.get("/product", {
          params: {
            page: pagination.page,
            limit: pagination.limit,
            category: filter.category !== "All" ? filter.category : undefined,
            brand: filter.brand || undefined,
            minPrice: filter.price?.[0],
            maxPrice: filter.price?.[1],
          },
        });

        if (pagination.page === 1) {
          dispatch(setProduct(productRes.data.data));
        } else {
          dispatch(appendProduct(productRes.data.data));
        }
        dispatch(fetchCart());
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, [
    dispatch,
    pagination.page,
    pagination.limit,
    filter.category,
    filter.brand,
    filter.price,
  ]);

  useEffect(() => {
    const fetchCategory = async () => {
      const categoryRes = await api.get("/category",);
      setCategory(categoryRes.data.data);
    };
    fetchCategory();
  }, []);


  const handlePagination = async () => {
    dispatch(setPagination());
  };

  const handleCart = (value, item) => {
    dispatch(setOpen(value));
    dispatch(
      addCartItem({
        productId: item._id,
        title: item.title,
        price: item.price,
        image: item.thumbnail,
        qty: item.qty,
      }),
    );
  };

  return (
    <>
      {isProductPage && <ProductNav />}
      <div className="product-page">
        {isProductPage && <ProductSideBar category={category} />}
        <div className="product-main">
          <h1>{isProductPage ? "All Products" : "Our Products"}</h1>
          <div className="card-container">
            {product?.map((item) => (
              <div
                className="card"
                key={item._id}
                onClick={() => navigate(`/productDetail/${item._id}`)}
              >
                <img src={item.thumbnail} alt={item.image} />

                <div className="card-body">
                  <Typography variant="h6" className="card-title">
                    {item.title.length > 20
                      ? `${item.title.slice(0, 20)}...`
                      : item.title}
                  </Typography>
                  <div className="discount-section">
                    <span className="discount">
                      {item.discountPercentage.toFixed(0)}% OFF
                    </span>

                    <div className="price-row">
                      <Typography variant="" className="discount-price">
                        ₹{item.price}
                      </Typography>

                      <Typography className="original-price">
                        M.R.P ₹{item.price}
                      </Typography>
                    </div>
                  </div>

                  <p>
                    {item.description.length > 70
                      ? `${item.description.slice(0, 70)}...`
                      : item.description}
                  </p>

                  <button
                    className="btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCart(true, item);
                    }}
                  >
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
            {!isProductPage && product?.length > 8 && (
              <button className="btn" onClick={() => navigate("/product")}>
                View All
              </button>
            )}

            {isProductPage && filter.category === "All" && (
              <button className="btn" onClick={handlePagination}>
                View More
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
