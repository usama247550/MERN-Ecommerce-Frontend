import React, { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import PageHero from "../component/PageHero";
import Rating from "../component/Rating";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {
  createReview,
  fetchSingleProduct,
  removeErrors,
  removeSuccess,
} from "../features/products/productSlice";
import { toast } from "react-toastify";
import Loader from "../component/Loader.jsx";
import {
  removeMessage,
  removeError,
  addItemToCart,
} from "../features/cart/cartSlice.js";
import PageTitle from "../component/PageTitle.jsx";
import { Textarea } from "../ui";
import { formatProductName } from "../utils/formatProductName";
import "../css/ProductDetail.css";

const ProductDetails = () => {
  const [userRating, setUserRating] = useState(0);
  const [userComment, setUserComment] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [productImage, setProductImage] = useState("");
  const dispatch = useDispatch();
  const { id } = useParams();

  const { loading, singleProduct, error, reviewLoading, reviewSuccess } =
    useSelector((state) => state.Products);

  const {
    loading: cartLoading,
    error: cartError,
    success,
    message,
  } = useSelector((state) => state.cart);

  const product = singleProduct?.product;
  const {
    name,
    price,
    description,
    numOfReviews,
    stock,
    rating,
    reviews,
    image,
  } = product || {};

  const displayName = formatProductName(name);
  const images = image || [];

  useEffect(() => {
    if (id) {
      dispatch(fetchSingleProduct(id));
    }
    return () => {
      dispatch(removeErrors());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeErrors());
    }
    if (cartError) {
      toast.error(cartError, { autoClose: 3000 });
      dispatch(removeError());
    }
  }, [dispatch, error, cartError]);

  useEffect(() => {
    if (success) {
      toast.success(message, { autoClose: 3000 });
      dispatch(removeMessage());
    }
  }, [dispatch, success, message]);

  useEffect(() => {
    const first = singleProduct?.product?.image?.[0]?.url;
    if (first) {
      setProductImage(first);
    }
  }, [singleProduct]);

  const increaseQuentity = () => {
    if (quantity >= stock) {
      toast.error("Cannot exceed available stock");
      return;
    }
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuentity = () => {
    if (quantity <= 1) {
      toast.error("Quantity cannot be less than 1");
      return;
    }
    setQuantity((prev) => prev - 1);
  };

  const addItem = () => {
    dispatch(addItemToCart({ id, quantity }));
    setQuantity(1);
  };

  const handleRatingChange = (newRating) => {
    setUserRating(newRating);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userRating) {
      toast.error("Please select a rating");
      return;
    }
    if (!userComment.trim()) {
      toast.error("Please write your review");
      return;
    }
    dispatch(
      createReview({ rating: userRating, comment: userComment, productId: id }),
    );
  };

  useEffect(() => {
    if (reviewSuccess) {
      toast.success("Review submitted successfully");
      dispatch(removeSuccess());
      setUserRating(0);
      setUserComment("");
      dispatch(fetchSingleProduct(id));
    }
  }, [dispatch, reviewSuccess, id]);

  const reviewCount = numOfReviews ?? 0;
  const heroSubtitle =
    rating != null
      ? `${Number(rating).toFixed(1)} average · ${reviewCount} ${reviewCount === 1 ? "review" : "reviews"}`
      : "Product details and reviews";

  return (
    <>
      <PageTitle
        title={
          displayName ? `${displayName} | ShopEasy` : "Product | ShopEasy"
        }
      />
      <Navbar />
      {loading ? (
        <Loader variant="product" />
      ) : (
        <main className="pdp-page">
          <PageHero
            trail={[{ to: "/products", label: "Products" }]}
            current={displayName || "Product"}
            title={displayName || "Product"}
            subtitle={heroSubtitle}
          />

          <div className="page-container pdp-layout">
            <section className="pdp-gallery" aria-label="Product images">
              <div className="pdp-gallery__main">
                <img src={productImage} alt={displayName} />
              </div>
              {images.length > 1 && (
                <div className="pdp-gallery__thumbs">
                  {images.map((img, index) => (
                    <button
                      type="button"
                      key={img._id || index}
                      onClick={() => setProductImage(img.url)}
                      className={`pdp-gallery__thumb ${
                        productImage === img.url ? "is-active" : ""
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img src={img.url} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="pdp-info" aria-labelledby="pdp-title">
              <h2 id="pdp-title" className="pdp-info__title">
                {displayName}
              </h2>

              <div className="pdp-info__rating-row">
                <Rating
                  value={rating}
                  onRatingChange={handleRatingChange}
                  disable
                />
                <p className="pdp-info__review-count">
                  ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                </p>
              </div>

              {description ? (
                <p className="pdp-info__desc">{description}</p>
              ) : null}

              <div className="pdp-price-card">
                <span className="pdp-price-card__label">Price</span>
                <p className="pdp-price-card__value">
                  PKR {Number(price || 0).toLocaleString()}
                </p>
              </div>

              <span
                className={`pdp-stock ${
                  stock > 0 ? "pdp-stock--in" : "pdp-stock--out"
                }`}
              >
                {stock > 0
                  ? `In stock · ${stock} available`
                  : "Out of stock"}
              </span>

              {stock > 0 && (
                <div className="pdp-purchase">
                  <span className="pdp-purchase__label">Quantity</span>
                  <div className="pdp-qty">
                    <button
                      type="button"
                      className="pdp-qty__btn"
                      onClick={decreaseQuentity}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="pdp-qty__value">{quantity}</span>
                    <button
                      type="button"
                      className="pdp-qty__btn"
                      onClick={increaseQuentity}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="pdp-add-cart"
                    onClick={addItem}
                    disabled={cartLoading}
                  >
                    {cartLoading ? "Adding to cart…" : "Add to cart"}
                  </button>
                </div>
              )}
            </section>
          </div>

          <div className="page-container pdp-reviews">
            <h3 className="pdp-reviews__heading">Reviews &amp; ratings</h3>
            <div className="pdp-reviews__grid">
              <form className="pdp-review-form" onSubmit={handleSubmit}>
                <h4 className="pdp-review-form__title">Write a review</h4>
                <p className="pdp-review-form__hint">
                  Share your experience with this product.
                </p>
                <Rating
                  value={userRating}
                  onRatingChange={handleRatingChange}
                  disable={false}
                />
                <Textarea
                  name="review"
                  placeholder="What did you like? How was the quality?"
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  className="mt-3"
                />
                <button
                  type="submit"
                  className="pdp-review-form__submit"
                  disabled={reviewLoading}
                >
                  {reviewLoading ? "Submitting…" : "Submit review"}
                </button>
              </form>

              <div>
                <h4 className="pdp-review-form__title">Customer reviews</h4>
                {!reviews?.length ? (
                  <p className="pdp-review-empty">
                    No reviews yet. Be the first to share your thoughts.
                  </p>
                ) : (
                  <ul className="pdp-review-list">
                    {reviews.map((review) => (
                      <li className="pdp-review-card" key={review._id}>
                        <p className="pdp-review-card__name">{review.name}</p>
                        <Rating
                          value={review.rating}
                          onRatingChange={handleRatingChange}
                          disable
                        />
                        <p className="pdp-review-card__comment">
                          {review.comment}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </main>
      )}
      <Footer />
    </>
  );
};

export default ProductDetails;