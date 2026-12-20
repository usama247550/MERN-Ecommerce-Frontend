import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineHome } from "react-icons/hi2";
import ProductsSidebar from "../component/products/ProductsSidebar";
import AnimateOnScroll from "../component/ui/AnimateOnScroll";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import Loader from "../component/Loader.jsx";
import { toast } from "react-toastify";
import { removeErrors } from "../features/products/productSlice.js";
import { useSelector, useDispatch } from "react-redux";
import Product from "../component/Product";
import { fetchProducts } from "../features/products/productSlice.js";
import Pagination from "../component/Pagination.jsx";
import PageTitle from "../component/PageTitle.jsx";
import { categoryItems } from "../data/homeMockData";
import "../css/Products.css";
import "../css/Product.css";

const Products = () => {
  const { loading, products, productsCount, error } = useSelector(
    (state) => state.Products,
  );

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get("keyword");
  const category = searchParams.get("category");
  const pageFromUrl = parseInt(searchParams.get("page"), 10) || 1;

  const [currPage, setCurrPage] = useState(pageFromUrl);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  useEffect(() => {
    setCurrPage(pageFromUrl);
  }, [pageFromUrl]);

  useEffect(() => {
    dispatch(fetchProducts({ keyword, page: currPage, category }));
  }, [dispatch, keyword, currPage, category]);

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  const handlePage = (page) => {
    if (page !== currPage) {
      setCurrPage(page);
      const newSearchParams = new URLSearchParams(location.search);
      if (page === 1) {
        newSearchParams.delete("page");
      } else {
        newSearchParams.set("page", page);
      }
      navigate(`?${newSearchParams.toString()}`);
    }
  };

  const updateQuery = (mutate) => {
    const newSearchParams = new URLSearchParams(location.search);
    mutate(newSearchParams);
    newSearchParams.delete("page");
    const qs = newSearchParams.toString();
    navigate(qs ? `?${qs}` : "/products");
  };

  const handleCategory = (cat) => {
    updateQuery((params) => {
      if (!cat || cat === "all") {
        params.delete("category");
      } else {
        params.set("category", cat);
      }
    });
  };

  const clearKeyword = () => {
    updateQuery((params) => params.delete("keyword"));
  };

  const activeCategoryLabel =
    categoryItems.find((c) => c.slug === category)?.name ??
    (category ? category.replace(/^\w/, (c) => c.toUpperCase()) : null);

  const pageTitle = keyword
    ? `Search: ${keyword}`
    : activeCategoryLabel
      ? activeCategoryLabel
      : "All Products";

  return (
    <>
      <PageTitle title={"Products"} />
      <Navbar />

      <div className="products-hero">
        <div className="page-container products-hero__inner">
          <nav className="products-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="products-breadcrumb__link">
              <HiOutlineHome className="text-base" />
              Home
            </Link>
            <span className="products-breadcrumb__sep">/</span>
            <span className="products-breadcrumb__current">Products</span>
          </nav>
          <h1 className="products-hero__title">{pageTitle}</h1>
          <p className="products-hero__subtitle">
            Browse our curated collection — quality products with secure
            checkout and fast delivery.
          </p>
        </div>
      </div>

      <main className="products-page">
        {loading ? (
          <Loader variant="products" />
        ) : (
          <>
          <div className="page-container products-mobile-nav">
            <ProductsSidebar
              category={category}
              onSelectCategory={handleCategory}
              variant="mobile"
            />
          </div>

          <div
            className={`page-container products-layout${sidebarExpanded ? "" : " products-layout--collapsed"}`}
          >
            <ProductsSidebar
              category={category}
              onSelectCategory={handleCategory}
              variant="desktop"
              expanded={sidebarExpanded}
              onToggle={() => setSidebarExpanded((open) => !open)}
            />

            <section className="products-listing">
              <AnimateOnScroll>
              <div className="products-toolbar">
                <div>
                  <h2 className="products-listing__title">Explore Products</h2>
                  <p className="products-listing__meta">
                    {productsCount > 0 ? (
                      <>
                        Showing{" "}
                        <strong>{products.length}</strong> of{" "}
                        <strong>{productsCount}</strong> items
                        {currPage > 1 ? ` · Page ${currPage}` : ""}
                      </>
                    ) : (
                      "No items to display"
                    )}
                  </p>
                </div>

                {(keyword || category) && (
                  <div className="products-filters">
                    {keyword && (
                      <button
                        type="button"
                        className="products-filter-chip"
                        onClick={clearKeyword}
                      >
                        Search: {keyword} ×
                      </button>
                    )}
                    {category && (
                      <button
                        type="button"
                        className="products-filter-chip"
                        onClick={() => handleCategory("all")}
                      >
                        {activeCategoryLabel} ×
                      </button>
                    )}
                  </div>
                )}
              </div>
              </AnimateOnScroll>

              {products?.length === 0 ? (
                <div className="products-empty">
                  <p className="products-empty__title">No products found</p>
                  <p className="products-empty__text">
                    Try another category or clear your search filters.
                  </p>
                  <button
                    type="button"
                    className="btn-primary mt-4"
                    onClick={() => handleCategory("all")}
                  >
                    View all products
                  </button>
                </div>
              ) : (
                <>
                  <AnimateOnScroll delay={100}>
                    <div className="products-grid">
                      {products.map((product, i) => (
                        <div
                          key={product._id}
                          className="products-grid__cell"
                          style={{ "--stagger": `${Math.min(i * 40, 360)}ms` }}
                        >
                          <Product product={product} />
                        </div>
                      ))}
                    </div>
                  </AnimateOnScroll>
                  <Pagination currPage={currPage} onPageChange={handlePage} />
                </>
              )}
            </section>
          </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Products;