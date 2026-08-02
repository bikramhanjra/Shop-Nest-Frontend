import React, { useEffect } from "react";
import {
  Box,
  Avatar,
  Chip,
  IconButton,
  Paper,
  Typography,
  InputBase,
  Button,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import api from "../../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setProduct } from "../../redux/product/productSlice";
import { getProducts } from "../../service/AdminProductService";
import { resetForm } from "../../redux/product/adminProductSlice";
import { snackbarOpen } from "../../redux/user/snackbarSlice";

const getStatusStyles = (status) => {
  if (status === "Active") {
    return { bgcolor: "#DCFCE7", color: "#166534" };
  }
  return { bgcolor: "#F3F4F6", color: "#000000" };
};

export default function AdminProducts() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.product);
  const navigate = useNavigate();

  const handleDelete = async (productId) => {
    try {
      const deleteResponse = await api.delete(
        `/product/deleteProduct/${productId}`,
      );

      const filteredProduct = products.filter(
        (product) => product._id !== deleteResponse.data.data,
      );
      dispatch(setProduct(filteredProduct));
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  const handleUpdate = (id) => {
    navigate(`/adminPanel/products/edit/${id}`);
  };

  const handleAddBtn = () => {
    dispatch(resetForm());
    navigate("/adminPanel/products/add");
  };
  const columns = [
    {
      field: "image",
      headerName: "IMAGE",
      width: 90,
      sortable: false,
      renderCell: (params) => (
        <Avatar
          src={params.row.thumbnail}
          alt="product"
          variant="rounded"
          sx={{ width: 42, height: 42, borderRadius: 2 }}
        />
      ),
    },
    {
      field: "name",
      headerName: "PRODUCT NAME",
      flex: 1,
      minWidth: 180,
      renderCell: (params) => (
        <Typography variant="body1" sx={{ fontWeight: 500, color: "#000000" }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: "category",
      headerName: "CATEGORY",
      flex: 1,
      minWidth: 130,
      renderCell: (params) => (
        <Typography
          variant="body2"
          sx={{ color: "#000000", fontSize: "0.95rem" }}
        >
          {params.value}
        </Typography>
      ),
    },
    {
      field: "price",
      headerName: "PRICE",
      flex: 1,
      minWidth: 120,
      renderCell: (params) => (
        <Typography
          variant="body2"
          sx={{ color: "#000000", fontSize: "0.95rem" }}
        >
          ₹{Number(params.value || 0).toLocaleString()}
        </Typography>
      ),
    },
    {
      field: "stock",
      headerName: "STOCK",
      flex: 1,
      minWidth: 100,
      renderCell: (params) => (
        <Typography
          variant="body2"
          sx={{ color: "#000000", fontSize: "0.95rem" }}
        >
          {params.value}
        </Typography>
      ),
    },
    {
      field: "status",
      headerName: "STATUS",
      flex: 1,
      minWidth: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          sx={{
            ...getStatusStyles(params.value),
            fontWeight: 600,
            fontSize: "0.8rem",
            borderRadius: 1,
            height: 26,
          }}
        />
      ),
    },
    {
      field: "actions",
      headerName: "ACTIONS",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleUpdate(params.row._id);
            }}
            sx={{ color: "#000000", mr: 1 }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(params.row._id);
            }}
            sx={{ color: "#000000" }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </>
      ),
    },
  ];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const products = await getProducts();
        dispatch(setProduct(products));
      } catch (error) {
        dispatch(
          snackbarOpen({
            message: error.message,
          }),
        );
      }
    }
    fetchProducts();
  }, [dispatch]);


  return (
    <Box
      sx={{
        boxSizing: "border-box",
        maxWidth: "100%",
        overflowX: "hidden",
        p: { xs: 2, md: 4 },
        bgcolor: "#FFFFFF",
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: 600, mb: 3, color: "#000000" }}
      >
        Products
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 0.5,
            border: "1px solid black",
            borderRadius: 2,
            transition: "border-color 0.2s",
            width: { xs: "100%", sm: "320px" },
            "&:focus-within": {
              borderColor: "#000000",
            },
          }}
        >
          <SearchIcon sx={{ color: "#000000", mr: 1, fontSize: 22 }} />
          <InputBase
            placeholder="Search products..."
            inputProps={{ "aria-label": "search" }}
            sx={{
              fontSize: "1rem",
              color: "#000000",
              width: "100%",
              "& input::placeholder": {
                color: "#000000",
                opacity: 1,
              },
            }}
          />
        </Box>
        <Button
          variant="contained"
          style={{
            fontSize: "1rem",
            borderRadius: "2rem",
            marginRight: "2rem",
            background: "linear-gradient(135deg, #111827, #374151)",
          }}
          onClick={handleAddBtn}
        >
          Add Product
        </Button>
      </Box>
      <Paper elevation={0} sx={{ border: "none", width: "100%" }}>
        <DataGrid
          rows={products}
          columns={columns}
          getRowId={(row) => row._id}
          autoHeight
          rowHeight={64}
          pageSizeOptions={[5, 6]}
          checkboxSelection
          disableRowSelectionOnClick
          disableColumnFilter
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 6,
                page: 0,
              },
            },
          }}
          sx={{
            border: "none",
            color: "#000000",

            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "transparent",
              color: "#000000",
              fontSize: "0.85rem",
              fontWeight: 700,
              borderBottom: "2px solid #F3F4F6",
            },

            "& .MuiDataGrid-columnSeparator": {
              display: "none",
            },

            "& .MuiDataGrid-menuIcon .MuiSvgIcon-root": {
              color: "#000000 !important",
            },

            "& .MuiIconButton-root": {
              color: "#000000",
            },

            "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
              outline: "none",
            },

            "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
              {
                outline: "none",
              },

            "& .MuiDataGrid-cell": {
              borderBottom: "1px solid #F3F4F6",
              display: "flex",
              alignItems: "center",
            },

            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#F9FAFB",
            },

            "& .MuiDataGrid-footerContainer": {
              borderTop: "none",
              color: "#000000",
            },

            "& .MuiCheckbox-root": {
              color: "black",
            },

            "& .Mui-checked": {
              color: "#000000 !important",
            },
          }}
        />
      </Paper>
    </Box>
  );
}
