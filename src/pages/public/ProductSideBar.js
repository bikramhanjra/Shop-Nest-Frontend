import React, { useState } from "react";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import "../../style/ProductSidebar.css";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  resetSelected,
  setSelected,
} from "../../redux/product/productFilterSlice";
import Slider from "@mui/material/Slider";
import { resetPagination } from "../../redux/product/paginationSlice";

export default function ProductSideBar({ category }) {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const product = useSelector((state) => state.product.product);
  const filters = useSelector((state) => state.productFilter.selected);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setSelected({ name, value }));
    dispatch(resetPagination());
  };
  const clearFilters = () => {
    dispatch(resetSelected());
  };

  return (
    <>
      <button className="mobile-toggle" onClick={toggleSidebar}>
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {isOpen && (
        <div className="productSidebar-overlay" onClick={toggleSidebar}></div>
      )}

      <div className={`productSidebar ${isOpen ? "open" : ""}`}>
        <h5 className="logo">Filtered By</h5>
        <div className="filter-section">
          <h4>Category</h4>

          {category?.map((item) => (
            <FormControlLabel
              control={
                <Radio
                  key={item._id}
                  checked={filters.category === item.categoryName}
                  name="category"
                  value={item.categoryName}
                  onChange={handleChange}
                />
              }
              label={item.categoryName}
            />
          ))}
        </div>

        <div className="filter-section">
          <h4>Brand</h4>
          {product?.map((item) => (
            <FormControlLabel
              control={
                <Checkbox
                  key={item.brandDetails[0]._id}
                  checked={filters.brand === item.brandDetails[0].brandName}
                  name="brand"
                  value={item.brandDetails[0].brandName}
                  onChange={handleChange}
                />
              }
              label={item.brandDetails[0].brandName}
            />
          ))}
        </div>
        <div className="filter-section">
          <h4>Price</h4>

          <Slider
            value={filters.price}
            min={0}
            max={50000}
            onChange={(e, newValue) =>
              dispatch(setSelected({ name: "price", value: newValue }))
            }
            onChangeCommitted={() => dispatch(resetPagination())}
            valueLabelDisplay="auto"
          />
        </div>
        <Button
          className="sidebarClear"
          sx={{ backgroundColor: "#374151", color: "white" }}
          onClick={clearFilters}
        >
          Clear Filters
        </Button>
      </div>
    </>
  );
}
