import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { useSelector, useDispatch } from "react-redux";
import { getProducts } from "../../service/AdminProductService";
import { setProduct } from "../../redux/product/productSlice";
import { useNavigate, useParams } from "react-router-dom";
import {
  addProduct,
  resetForm,
  setProductForEdit,
} from "../../redux/product/adminProductSlice";
import api from "../../api/axiosInstance";
import { resetSnackbar, snackbarOpen } from "../../redux/user/snackbarSlice";

export default function AddProduct() {
  const productForm = useSelector((state) => state.adminProduct.product);

  const [category, setCategory] = useState([]);
  const [brand, setBrand] = useState([]);

  const { id } = useParams();
  const isEditMode = Boolean(id);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const products = await getProducts();
        dispatch(setProduct(products));
      } catch (error) {
        console.log(error);
      }
    }

    fetchProducts();
  }, [dispatch]);

  useEffect(() => {
    async function fetchData() {
      try {
        const categoryRes = await api.get("/category");
        setCategory(categoryRes.data.data);
        const brandRes = await api.get("/brand");
        setBrand(brandRes.data.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const response = await api.get(`/adminProduct/getById/${id}`);
        const selectedProduct = response.data.data;
        dispatch(
          setProductForEdit({
            ...selectedProduct,
            name: selectedProduct.title,
            discount: selectedProduct.discountPercentage,
            images: selectedProduct.images?.images || [],
            category: selectedProduct.category?.categoryName || "",
            brand: selectedProduct.brand?.brandName || "",
          }),
        );
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    dispatch(
      addProduct({
        name,
        value,
      }),
    );
  };

  const handleOpen = (message) => {
    dispatch(
      snackbarOpen({
        message,
      }),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...productForm,
      images: Array.isArray(productForm.images)
        ? productForm.images
        : productForm.images
            ?.split(",")
            .map((img) => img.trim())
            .filter(Boolean) || [],
    };

    try {
      if (isEditMode) {
        const response = await api.put(`/product/editProduct/${id}`, payload);

        const data = response.data;

        if (data.success) {
          handleOpen(data.message);

          setTimeout(() => {
            navigate("/adminPanel/products");
            dispatch(resetForm());
            dispatch(resetSnackbar());
          }, 2000);
        }
      } else {
        const response = await api.post("/product/attachProduct", payload);

        const data = response.data;

        if (data.success) {
          handleOpen(data.message);

          setTimeout(() => {
            dispatch(resetForm());
          }, 2000);
        }
      }
    } catch (err) {
      if (err?.response?.data?.errors) {
        handleOpen(err.response.data.errors[0].msg);
      } else if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else {
        handleOpen("Something went Wrong");
      }
    }
  };

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      "&:hover fieldset": {
        borderColor: "black",
      },
      "&.Mui-focused fieldset": {
        borderColor: "black",
        borderWidth: "2px",
      },
    },
    "& .MuiInputLabel-root": {
      color: "black",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "black",
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        p: 4,
        bgcolor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "70%",
          maxWidth: "80vw",
          p: 4,
          border: "2px solid black",
          bgcolor: "#f5f5f5",
          borderRadius: 6,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: 600,
            mb: 2,
          }}
        >
          {isEditMode ? "Edit Product" : "Add Product"}
        </Typography>

        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1fr 1fr",
              },
              gap: 3,
            }}
          >
            <TextField
              label="Product Name"
              name="name"
              value={productForm.name || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Price"
              name="price"
              type="number"
              value={productForm.price || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Thumbnail URL"
              name="thumbnail"
              value={productForm.thumbnail || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Discount Percentage"
              name="discount"
              type="number"
              value={productForm.discount || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <Autocomplete
              freeSolo
              sx={inputStyle}
              options={category.map((item) => item.categoryName)}
              value={productForm.category || ""}
              onChange={(event, value) => {
                dispatch(
                  addProduct({
                    name: "category",
                    value: value || "",
                  }),
                );
              }}
              onInputChange={(event, newInputValue) => {
                dispatch(
                  addProduct({
                    name: "category",
                    value: newInputValue,
                  }),
                );
              }}
              renderInput={(params) => (
                <TextField {...params} label="Category" />
              )}
            />

            <Autocomplete
              freeSolo
              sx={inputStyle}
              options={brand.map((item) => item.brandName)}
              value={productForm.brand || ""}
              onChange={(event, value) => {
                dispatch(
                  addProduct({
                    name: "brand",
                    value: value || "",
                  }),
                );
              }}
              onInputChange={(event, newInputValue) => {
                dispatch(
                  addProduct({
                    name: "brand",
                    value: newInputValue,
                  }),
                );
              }}
              renderInput={(params) => <TextField {...params} label="Brand" />}
            />

            <TextField
              label="Stock"
              name="stock"
              type="number"
              value={productForm.stock || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Rating"
              name="rating"
              type="number"
              value={productForm.rating || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              multiline
              rows={3}
              value={productForm.description || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <TextField
              label="Image URLs (comma separated)"
              name="images"
              multiline
              rows={3}
              value={productForm.images || ""}
              onChange={handleChange}
              sx={inputStyle}
              fullWidth
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                py: 1.8,
                borderRadius: 10,
                fontSize: "1rem",
                background: "linear-gradient(135deg, #111827, #374151)",
              }}
            >
              {isEditMode ? "EDIT PRODUCT" : "ADD PRODUCT"}
            </Button>

            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/adminPanel/products")}
              sx={{
                mt: 2,
                py: 1.8,
                borderRadius: 10,
                fontSize: "1rem",
                background: "linear-gradient(135deg, #111827, #374151)",
              }}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}
