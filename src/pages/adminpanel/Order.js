import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  InputBase,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { useEffect } from "react";
import api from "../../api/axiosInstance";

const getStatusStyles = (status) => {
  switch (status) {
    case "In Progress":
      return { bgcolor: "#F3E8FF", color: "#000000" };
    case "confirmed":
      return { bgcolor: "#DCFCE7", color: "#000000" };
    case "pending":
      return { bgcolor: "#E0F2FE", color: "#000000" };
    case "placed":
      return { bgcolor: "#FEF9C3", color: "#000000" };
    case "Rejected":
      return { bgcolor: "#F3F4F6", color: "#000000" };
    default:
      return { bgcolor: "#F3F4F6", color: "#000000" };
  }
};

export default function Order() {
  const [details, setDetails] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/adminOrder");
        setDetails(res.data.data);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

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
        Order List
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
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
            placeholder="Search orders..."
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
      </Box>
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "none", overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 800 }} aria-label="order list table">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                ORDER ID
              </TableCell>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                USER
              </TableCell>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                TITLE
              </TableCell>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                ADDRESS
              </TableCell>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                PRICE
              </TableCell>
              <TableCell
                sx={{
                  color: "#000000",
                  borderBottom: "2px solid #F3F4F6",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                STATUS
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {details.map(
              (row, index) => (
                (
                  <TableRow
                    key={index}
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                      "&:hover": { bgcolor: "#F9FAFB" },
                      cursor: "pointer",
                    }}
                  >
                    <TableCell
                      sx={{
                        borderBottom: "1px solid #F3F4F6",
                        fontWeight: 500,
                        fontSize: "0.95rem",
                        color: "#000000",
                      }}
                    >
                      {row.userId}
                    </TableCell>

                    <TableCell sx={{ borderBottom: "1px solid #F3F4F6" }}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                      >
                        <Avatar
                          src={row.avatar}
                          alt={row.name}
                          sx={{ width: 32, height: 32 }}
                        />
                        <Typography
                          variant="body1"
                          sx={{
                            fontWeight: 500,
                            color: "#000000",
                            fontSize: "0.95rem",
                          }}
                        >
                          {row.shippingAddress.email}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell
                      sx={{
                        borderBottom: "1px solid #F3F4F6",
                        color: "#000000",
                        fontSize: "0.95rem",
                      }}
                    >
                      {row.items[0].title || "N/A"}
                    </TableCell>

                    <TableCell
                      sx={{
                        borderBottom: "1px solid #F3F4F6",
                        color: "#000000",
                        fontSize: "0.95rem",
                      }}
                    >
                      {row.shippingAddress.city}
                    </TableCell>

                    <TableCell
                      sx={{
                        borderBottom: "1px solid #F3F4F6",
                        color: "#000000",
                        fontSize: "0.95rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ₹ {row.items[0].price}
                    </TableCell>

                    <TableCell sx={{ borderBottom: "1px solid #F3F4F6" }}>
                      <Chip
                        label={row.orderStatus}
                        size="small"
                        sx={{
                          ...getStatusStyles(row.orderStatus),
                          fontWeight: 600,
                          fontSize: "0.8rem",
                          borderRadius: 1,
                          height: 26,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                )
              ),
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
