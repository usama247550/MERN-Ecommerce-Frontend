import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  createProducts,
  removeError,
  removeSuccess,
} from "../features/admin/adminSlice.js";
import AdminLayout from "../component/admin/AdminLayout";

const CreateProduct = () => {
  const { loading, success, error } = useSelector((state) => state.admin);
  const [isFirstRender, setIsFirstRender] = useState(true);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
  });
  const [images, setImages] = useState([]);
  const [previewImg, setPreviewImg] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
    dispatch(createProducts({ productData: myForm }));
  };

  useEffect(() => {
    dispatch(removeSuccess());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
      return;
    }
    if (success) {
      toast.success("Product created successfully.");
      dispatch(removeSuccess());
      navigate("/ProductList");
    }
  }, [dispatch, success, isFirstRender, navigate]);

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

  return (
    <AdminLayout
      pageTitle="Create Product"
      title="Add product"
      subtitle="Create a new catalog listing with images and details."
    >
      <section className="admin-panel">
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form__group">
            <label htmlFor="name">Product name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Premium leather watch"
              name="name"
              value={product.name}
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
              placeholder="0"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="4"
              placeholder="Describe the product…"
              name="description"
              value={product.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={product.category}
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
            <label htmlFor="image">Product images</label>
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
            {loading ? "Creating…" : "Create product"}
          </button>
        </form>
      </section>
    </AdminLayout>
  );
};

export default CreateProduct;