import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  adminProducts,
  deleteProdcutReviews,
  getProdcutReviews,
  removeError,
  removeSuccess,
} from "../features/admin/adminSlice";
import { toast } from "react-toastify";
import AdminLayout from "../component/admin/AdminLayout";
import { formatProductName } from "../utils/formatProductName";

const ProductReviews = () => {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState([]);
  const { loading, error, reviews, products, success } = useSelector(
    (state) => state.admin
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(adminProducts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, error]);

  const viewReviews = (id) => {
    if (id) {
      setSelectedProductId(id);
      dispatch(getProdcutReviews(id));
    }
  };

  useEffect(() => {
    setSelectedProduct(reviews ?? []);
  }, [reviews]);

  const deleteReview = (reviewId) => {
    if (!selectedProductId) return;
    if (window.confirm("Delete this review?")) {
      dispatch(
        deleteProdcutReviews({
          productId: selectedProductId,
          reviewId,
        })
      );
    }
  };

  useEffect(() => {
    if (success && selectedProductId) {
      toast.success("Review deleted.");
      dispatch(removeSuccess());
      dispatch(getProdcutReviews(selectedProductId));
      dispatch(adminProducts());
    }
  }, [dispatch, success, selectedProductId]);

  const selectedName = products.find((p) => p._id === selectedProductId)?.name;

  return (
    <AdminLayout
      pageTitle="Product Reviews"
      title="Reviews"
      subtitle="View and moderate customer feedback by product."
      loading={loading && !products.length}
    >
      <section className="admin-panel">
        <h2 className="admin-panel__title">All products</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Image</th>
                <th>Reviews</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, idx) => (
                <tr key={p._id}>
                  <td>{idx + 1}</td>
                  <td>{formatProductName(p.name)}</td>
                  <td>
                    <img
                      src={p.image?.[0]?.url}
                      alt={p.name}
                      className="admin-table__thumb"
                    />
                  </td>
                  <td>{p.numOfReviews ?? 0}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn admin-btn--sm admin-btn--secondary"
                      onClick={() => viewReviews(p._id)}
                    >
                      View reviews
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-panel">
        <h2 className="admin-panel__title">
          {selectedProductId
            ? `Reviews — ${formatProductName(selectedName || "Product")}`
            : "Product reviews"}
        </h2>
        {!selectedProductId ? (
          <p className="admin-empty">Select a product to see its reviews.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Reviewer</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {selectedProduct.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="admin-empty">
                      No reviews for this product.
                    </td>
                  </tr>
                ) : (
                  selectedProduct.map((r, idx) => (
                    <tr key={r._id}>
                      <td>{idx + 1}</td>
                      <td>{r.name}</td>
                      <td>{r.rating} / 5</td>
                      <td>{r.comment}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-btn admin-btn--sm admin-btn--danger"
                          onClick={() => deleteReview(r._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminLayout>
  );
};

export default ProductReviews;