import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { HiOutlineHeart, HiHeart } from "react-icons/hi2";
import { BsCartPlus } from "react-icons/bs";
import { toast } from "react-toastify";
import Rating from "./Rating";
import { formatProductName } from "../utils/formatProductName";
import {
  addItemToCart,
  removeError,
  removeMessage,
} from "../features/cart/cartSlice";

const Product = ({ product }) => {
  const dispatch = useDispatch();
  const { loading, success, message, error } = useSelector(
    (state) => state.cart,
  );
  const [isFavorite, setIsFavorite] = useState(false);
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    if (success && message) {
      toast.success(message, { toastId: "cart" });
      dispatch(removeMessage());
      setAddingId(null);
    }
  }, [dispatch, success, message]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || error);
      dispatch(removeError());
      setAddingId(null);
    }
  }, [dispatch, error]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock <= 0) {
      toast.error("Product is out of stock");
      return;
    }
    setAddingId(product._id);
    dispatch(addItemToCart({ id: product._id, quantity: 1 }));
  };

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite((prev) => !prev);
  };

  const imageUrl = product.image?.[0]?.url;
  const reviewCount = product.numOfReviews ?? 0;
  const displayName = formatProductName(product.name);

  return (
    <article className="product-card group relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_24px_rgb(15_23_42/0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-primary-200/80 hover:shadow-[0_20px_48px_rgb(37_99_235/0.14)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 scale-x-0 bg-gradient-to-r from-primary-500 via-sky-400 to-indigo-500 transition-transform duration-500 group-hover:scale-x-100" />
      <Link
        to={`/singleProduct/${product._id}`}
        className="relative block overflow-hidden bg-surface-subtle"
      >
        <div className="product-card__image-wrap aspect-square w-full overflow-hidden bg-[#f8f9fb]">
          <img
            src={imageUrl}
            alt={displayName}
            className="product-card__image h-full w-full object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>

        {product.category && (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md backdrop-blur-sm">
            {product.category}
          </span>
        )}

        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-text-muted shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:text-danger-500"
        >
          {isFavorite ? (
            <HiHeart className="text-lg text-danger-500" />
          ) : (
            <HiOutlineHeart className="text-lg" />
          )}
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link to={`/singleProduct/${product._id}`} className="flex-1">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-slate-800 transition-colors duration-300 group-hover:text-primary-600 sm:text-[15px]">
            {displayName}
          </h3>

          <div className="mt-2 flex items-center gap-1.5">
            <Rating value={product.rating} disable={true} />
            {reviewCount > 0 && (
              <span className="text-xs text-text-muted">({reviewCount})</span>
            )}
          </div>

          <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
            <span className="text-xs font-semibold text-primary-600">PKR </span>
            {product.price?.toLocaleString()}
            <span className="text-sm font-medium text-slate-400">/-</span>
          </p>
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={loading && addingId === product._id}
          className="btn-primary btn-shine mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-blue-600 py-2.5 text-sm font-bold shadow-md shadow-primary-500/25 transition-all duration-300 hover:from-primary-500 hover:to-blue-500 hover:shadow-lg hover:shadow-primary-500/35 active:scale-[0.98] disabled:opacity-60"
        >
          <BsCartPlus className="text-base" />
          {loading && addingId === product._id ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </article>
  );
};

export default Product;
