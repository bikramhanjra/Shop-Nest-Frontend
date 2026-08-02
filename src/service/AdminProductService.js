import api from "../api/axiosInstance";

export const getProducts = async () => {
  const res = await api.get("/adminProduct");
  return res.data.data.map((item) => ({
    _id: item._id,
    thumbnail: item.thumbnail,
    name: item.title,
    category: item.category?.categoryName,
    price: item.price,
    stock: item.stock,
    status: item.deleted ? "Inactive" : "Active",
    brand: item.brand?.brandName,
    discount: item.discountPercentage,
    rating: item.rating,
    description: item.description,
    images: item.images?.images || [],
  }));
};
