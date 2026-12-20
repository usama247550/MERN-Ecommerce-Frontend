import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  removeError,
  removeSuccess,
  updateProduct,
} from "../features/admin/adminSlice.js";
import { useNavigate, useParams } from "react-router-dom";
import { fetchSingleProduct } from "../features/products/productSlice.js";
import AdminLayout from "../component/admin/AdminLayout";

const UpdateProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleProduct, loading: productLoading } = useSelector(
    (state) => state.Products
  );
  const { loading, success, error } = useSelector((state) => state.admin);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
  });
  const [images, setImages] = useState([]);
  const [previewImg, setPreviewImg] = useState([]);
  const categories = ["phone", "laptop", "watch", "women", "men"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, price, description, category } = product;
    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("price", price);
    myForm.set("description", description);
    myForm.set("category", category);
    images.forEach((img) => {
      myForm.append("image", img);
    });
    dispatch(updateProduct({ id, productData: myForm }));
  };

  useEffect(() => {
    if (id) dispatch(fetchSingleProduct(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (success) {
      toast.success("Product updated successfully.");
      dispatch(removeSuccess());
      navigate("/ProductList");
    }
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, success, error, navigate]);

  const createImage = (e) => {
    const files = Array.from(e.target.files);
    setPreviewImg([]);
    setImages([]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setPreviewImg((old) => [...old, reader.result]);
          setImages((old) => [...old, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  useEffect(() => {
    if (singleProduct?.product) {
      setProduct({
        name: singleProduct.product.name,
        price: singleProduct.product.price,
        description: singleProduct.product.description,
        category: singleProduct.product.category,
      });
    }
  }, [singleProduct]);

  return (
    <AdminLayout
      pageTitle="Update Product"
      title="Edit product"
      subtitle="Update pricing, copy, category, or images."
      loading={productLoading}
      loadingVariant="form"
    >
      <section className="admin-panel">
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form__group">
            <label htmlFor="name">Product name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={product.name || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="price">Price (PKR)</label>
            <input
              id="price"
              type="number"
              min="0"
              name="price"
              value={product.price || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="4"
              name="description"
              value={product.description || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={product.category || ""}
              onChange={handleChange}
              required
            >
              <option value="">Choose category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-form__group">
            <label htmlFor="image">Replace images (optional)</label>
            <input
              id="image"
              type="file"
              multiple
              accept="image/*"
              name="image"
              onChange={createImage}
            />
          </div>
          {previewImg.length > 0 ? (
            <div className="admin-form__previews">
              {previewImg.map((img, ind) => (
                <img
                  key={ind}
                  src={img}
                  alt="Preview"
                  className="admin-form__preview"
                />
              ))}
            </div>
          ) : null}

          <button type="submit" className="admin-btn" disabled={loading}>
            {loading ? "Saving…" : "Save changes"}
          </button>
        </form>
      </section>
    </AdminLayout>
  );
};

export default UpdateProduct;