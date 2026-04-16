import axios from "axios";

// ✅ Axios instance with base config
const API_BASE_URL = "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Optional: Include token for auth-protected routes
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

// ✅ Global error handler
const handleApiError = (error, message = "API Error") => {
  console.error(`❌ ${message}:`, error.response?.data || error.message);
  return null;
};

/** ============================ ✅ PRODUCT APIs ============================ **/

export const fetchAllProducts = async () => {
  try {
    const response = await axiosInstance.get("/products/all-products");
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching products");
  }
};

export const fetchProductById = async (productId) => {
  try {
    const response = await axiosInstance.get(`/products/${productId}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching product by ID");
  }
};

export const addProduct = async (productData) => {
  try {
    const response = await axiosInstance.post("/products/add-product", productData);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error adding product");
  }
};

export const updateProduct = async (productId, collectionName, updatedData) => {
  try {
    const response = await axiosInstance.put(
      `/products/update-product/${productId}`,
      { ...updatedData, collectionName }
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error updating product");
  }
};

export const deleteProduct = async (productId, collectionName) => {
  try {
    const response = await axiosInstance.delete(
      `/products/delete-product/${productId}`,
      { data: { collectionName } }
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error deleting product");
  }
};

/** ============================ ✅ USER APIs ============================ **/

export const fetchUserData = async (id) => {
  if (!id) {
    console.error("❌ User ID is undefined");
    return null;
  }

  try {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching user data");
  }
};

/** ============================ ✅ ADMIN USER MANAGEMENT ============================ **/

export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get("/admin/users");
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching users");
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await axiosInstance.delete(`/admin/users/${userId}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error deleting user");
  }
};

export const updateUser = async (userId, updatedFields) => {
  try {
    const response = await axiosInstance.put(`/admin/users/${userId}`, updatedFields);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error updating user");
  }
};

/** ============================ ✅ ORDER APIs ============================ **/

export const createOrder = async (orderData) => {
  try {
    const response = await axiosInstance.post("/orders", orderData);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error creating order");
  }
};

export const fetchAllOrders = async () => {
  try {
    const response = await axiosInstance.get("/orders");
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching all orders");
  }
};

export const fetchUserOrders = async (userId) => {
  try {
    const response = await axiosInstance.get(`/orders/user-orders/${userId}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching user orders");
  }
};

export const fetchOrderByTransactionId = async (transactionId) => {
  try {
    const response = await axiosInstance.get(`/orders/summary/${transactionId}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error fetching order by transaction ID");
  }
};

export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const response = await axiosInstance.put(`/orders/update/${orderId}`, {
      status: newStatus,
    });
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error updating order status");
  }
};

export const cancelOrder = async (orderId) => {
  try {
    const response = await axiosInstance.put(`/orders/cancel/${orderId}`);
    return response.data;
  } catch (error) {
    return handleApiError(error, "Error cancelling order");
  }
};




