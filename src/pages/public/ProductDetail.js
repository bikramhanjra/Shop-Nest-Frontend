import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Typography, Button } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import "../../style/ProductDetail.css";
import { useState, useEffect } from "react";
import { setOpen } from "../../redux/cart/drawerSlice";
import { addCartItem } from "../../redux/cart/cartItemSlice";
import StarIcon from "@mui/icons-material/Star";
import api from "../../api/axiosInstance";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const productRes = await api.get(`/product/getById/${id}`);
        setProduct(productRes.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, [id]);

  const discountPrice =
    product?.price && product?.discountPercentage
      ? (product.price / 100) * product.discountPercentage
      : 0;

  const allImages = product
    ? [
        product.thumbnail,
        ...(product.images?.images || []),
      ].filter(Boolean)
    : [];

  useEffect(() => {
    setCurrentIndex(0);
  }, [product]);

  const prevImage = () => {
    if (allImages.length === 0) return;

    setCurrentIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1,
    );
  };

  const nextImage = () => {
    if (allImages.length === 0) return;

    setCurrentIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1,
    );
  };

  const handleCart = (value, item) => {
    dispatch(setOpen(value));

    dispatch(
      addCartItem({
        productId: item._id,
        title: item.title,
        price: item.price,
        image: item.thumbnail,
        qty: item.qty || 1,
      }),
    );
  };

  if (!product) {
    return (
      <div className="detail-container">
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="detail-image">
        <div className="image-gallery">
          <div className="thumbnail-container">
            {allImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumb-${index}`}
                className={`thumbnail ${
                  currentIndex === index ? "active" : ""
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>

          <div className="main-image-wrapper">
            <button className="arrow-btn left" onClick={prevImage}>
              <ChevronLeft />
            </button>

            <img
              src={allImages[currentIndex]}
              alt={product.title}
              className="main-image"
            />

            <button className="arrow-btn right" onClick={nextImage}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div className="detail-info">
        <div className="detail-top">
          <span className="detail-category">
            {product.category?.categoryName}
          </span>

          <span className="detail-discount">
            {product.discountPercentage?.toFixed(0)}% OFF
          </span>
        </div>

        <Typography variant="h4" className="detail-title">
          {product.title}
        </Typography>

        <Typography className="detail-brand">
          Brand: {product.brand?.brandName}
        </Typography>

        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            mt: 1,
          }}
          className="detail-rating"
        >
          <StarIcon fontSize="small" />
          {product.rating} / 5
        </Typography>

        <div className="detail-price-row">
          <Typography className="detail-discount-price">
            ₹{(product.price - discountPrice).toFixed(0)}.00
          </Typography>

          <Typography className="detail-original-price">
            M.R.P ₹{product.price}
          </Typography>
        </div>

        <Typography className="detail-description">
          {product.description}
        </Typography>

        <Button
          variant="contained"
          size="large"
          className="add-btn"
          onClick={() => handleCart(true, product)}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}