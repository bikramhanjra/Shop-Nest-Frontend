import React from "react";
import { Box, Button } from "@mui/material";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import DevicesIcon from "@mui/icons-material/Devices";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import ChairIcon from "@mui/icons-material/Chair";
import LightIcon from "@mui/icons-material/Light";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SpaIcon from "@mui/icons-material/Spa";
import WatchIcon from "@mui/icons-material/Watch";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useDispatch, useSelector } from "react-redux";
import { setSelected } from "../../redux/product/productFilterSlice";

const filters = [
  { id: 1, categoryName: "All", icon: <FormatListBulletedIcon /> },
  { id: 2, categoryName: "Electronics", icon: <DevicesIcon /> },
  { id: 3, categoryName: "Fashion", icon: <ShoppingBagIcon /> },
  { id: 4, categoryName: "Laptop", icon: <LaptopMacIcon /> },
  { id: 5, categoryName: "Home-decoration", icon: <LightIcon /> },
  { id: 6, categoryName: "Mobile", icon: <PhoneIphoneIcon /> },
  { id: 7, categoryName: "Furniture", icon: <ChairIcon /> },
  { id: 8, categoryName: "Beauty", icon: <SpaIcon /> },
  { id: 9, categoryName: "Watch", icon: <WatchIcon /> },
  { id: 10, categoryName: "Perfume", icon: <LocalFloristIcon /> },
  { id: 11, categoryName: "Eyewear", icon: <VisibilityIcon /> },
  { id: 12, categoryName: "Grocery", icon: <ShoppingBasketIcon /> },
];

function ProductNav() {
  const selected = useSelector((state)=> state.productFilter.selected)
  const dispatch = useDispatch();
  const handleFilter = (e) => {
    const {name, value } = e.target;
    dispatch(setSelected({name, value}))
  };

  return (
    <Box
      sx={{
        display: "flex", 
        gap: 1,
        px: 2,
        py: 1,
        overflowX: "auto",
        borderBottom: "1px solid #e5e7eb",
        "&::-webkit-scrollbar": {
          display: "none",
        },
        scrollbarWidth: "none",
      }}
    >
      {filters.map((filter) => (
        <Button
          key={filter.id}
          onClick={handleFilter}
          name="category"
          value={filter.categoryName}
          variant={selected === filter.categoryName ? "contained" : "text"}
          sx={{
            whiteSpace: "nowrap",
            textTransform: "none",
            borderRadius: "20px",
            px: 2,
            backgroundColor: selected.category === filter.categoryName ? "#f5f7fb" : "#374151",
            color: selected.category === filter.categoryName ? "#374151" : "white",
            gap: { xs: 0, md: 1 },
            minWidth: "auto",
          }}
        >
          {filter.icon}
          {filter.categoryName}
        </Button>
      ))}
    </Box>
  );
}

export default ProductNav;
