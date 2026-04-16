import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import "../../css_admin/css_components/ProductTable.css";

const ProductTable = ({ products, onEdit, onDelete }) => {
    return (
        <div className="table-container">
            <h2>Manage Products</h2>
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <tr key={product._id}>
                                <td>
                                    <img src={product.image} alt={product.name} className="product-image" />
                                </td>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>₹{product.price}</td>
                                <td>{product.stock}</td>
                                <td>
                                    <button className="edit-btn" onClick={() => onEdit(product)}>
                                        <FaEdit />
                                    </button>
                                    <button className="delete-btn" onClick={() => onDelete(product._id)}>
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No products available</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;
