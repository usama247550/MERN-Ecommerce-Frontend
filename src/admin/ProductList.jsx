import React, { useEffect, useState } from "react";
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
  adminProducts,
  removeError,
  removeSuccess,
  deleteProduct,
} from "../features/admin/adminSlice";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import AdminLayout from "../component/admin/AdminLayout";
import { formatProductName } from "../utils/formatProductName";
import { formatMoney } from "../utils/formatMoney";

const ProductList = () => {
  const dispatch = useDispatch();
  const { products, loading, error, success } = useSelector(
    (state) => state.admin
  );
  const [isFirstRender, setIsFirstRender] = useState(true);

  useEffect(() => {
    dispatch(adminProducts());
    dispatch(removeSuccess());
  }, [dispatch]);

  const removeProduct = (id) => {
    if (window.confirm("Delete this product? This cannot be undone.")) {
      dispatch(deleteProduct({ id }));
    }
  };

  useEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
      return;
    }
    if (success) {
      toast.success("Product deleted successfully.");
      dispatch(removeSuccess());
      dispatch(adminProducts());
    }
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, error, success, isFirstRender]);

  return (
    <AdminLayout
      pageTitle="Product List"
      title="Products"
      subtitle={`${products.length} item${products.length === 1 ? "" : "s"} in catalog`}
      loading={loading}
    >
      <section className="admin-panel">
        {products.length === 0 ? (
          <p className="admin-empty">No products yet. Add your first product.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={product?.image?.[0]?.url}
                        alt={product.name}
                        className="admin-table__thumb"
                      />
                    </td>
                    <td>{formatProductName(product.name)}</td>
                    <td>{formatMoney(product.price)}</td>
                    <td>{product.rating ?? "N/A"}</td>
                    <td style={{ textTransform: "capitalize" }}>
                      {product.category}
                    </td>
                    <td>{product.stock}</td>
                    <td>{product.createdAt?.substring(0, 10)}</td>
                    <td>
                      <div className="admin-actions">
                        <Link
                          to={`/updateProduct/${product._id}`}
                          className="admin-icon-btn"
                          title="Edit product"
                        >
                          <MdModeEditOutline />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn--danger"
                          onClick={() => removeProduct(product._id)}
                          title="Delete product"
                        >
                          <MdDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminLayout>
  );
};

export default ProductList;