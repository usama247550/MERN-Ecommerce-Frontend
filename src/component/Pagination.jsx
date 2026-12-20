import React from "react";
import { useSelector } from "react-redux";

const Pagination = ({
  currPage,
  onPageChange,
  nextPageText = "Next",
  prePageText = "Prev",
  firstPageText = "First",
  lastPageText = "Last",
}) => {
  const { products, totalPages } = useSelector((state) => state.Products);

  if (products.length === 0 || totalPages <= 1) return null;

  const getPageNumber = () => {
    const pageNumbers = [];
    const pageWindow = 2;
    for (
      let i = Math.max(1, currPage - pageWindow);
      i <= Math.min(totalPages, currPage + pageWindow);
      i++
    ) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };

  const page = Number(currPage) || 1;

  return (
    <nav
      className="shop-pagination my-8 flex flex-wrap items-center justify-center gap-2 px-2"
      aria-label="Product pages"
    >
      {page > 1 && (
        <>
          <button
            type="button"
            className="shop-pagination__btn shop-pagination__btn--nav"
            onClick={() => onPageChange(1)}
          >
            {firstPageText}
          </button>
          <button
            type="button"
            className="shop-pagination__btn shop-pagination__btn--nav"
            onClick={() => onPageChange(page - 1)}
          >
            {prePageText}
          </button>
        </>
      )}

      {getPageNumber().map((number) => {
        const isActive = page === number;
        return (
          <button
            key={number}
            type="button"
            className={`shop-pagination__btn shop-pagination__page${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onPageChange(number)}
          >
            {number}
          </button>
        );
      })}

      {page < totalPages && (
        <>
          <button
            type="button"
            className="shop-pagination__btn shop-pagination__btn--nav"
            onClick={() => onPageChange(page + 1)}
          >
            {nextPageText}
          </button>
          <button
            type="button"
            className="shop-pagination__btn shop-pagination__btn--nav"
            onClick={() => onPageChange(totalPages)}
          >
            {lastPageText}
          </button>
        </>
      )}
    </nav>
  );
};

export default Pagination;