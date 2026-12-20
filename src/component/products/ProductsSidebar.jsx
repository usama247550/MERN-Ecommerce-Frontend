import React from "react";
import {
  HiOutlineSquares2X2,
  HiChevronDoubleLeft,
  HiChevronDoubleRight,
} from "react-icons/hi2";
import { categoryItems } from "../../data/homeMockData";

const CategoryButton = ({
  slug,
  name,
  icon: Icon,
  active,
  onClick,
  index,
  pill = false,
  showIcon = true,
  collapsed = false,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    title={collapsed ? name : undefined}
    className={`products-category${pill ? " products-category--pill" : ""}${slug == null ? " products-category--all" : ""}${collapsed ? " products-category--collapsed" : ""}${active ? " is-active" : ""}`}
    style={{ "--stagger": `${index * 45}ms` }}
  >
    {showIcon && Icon && (
      <span className="products-category__icon">
        <Icon />
      </span>
    )}
    {!collapsed && (
      <span className="products-category__label">{name}</span>
    )}
  </button>
);

const ProductsSidebar = ({
  category,
  onSelectCategory,
  variant = "desktop",
  expanded = true,
  onToggle,
}) => {
  if (variant === "mobile") {
    return (
      <div className="products-sidebar products-sidebar--mobile lg:hidden">
        <p className="products-sidebar__mobile-label">Categories</p>
        <div className="products-categories products-categories--scroll">
          <CategoryButton
            slug={null}
            name="All"
            active={!category}
            onClick={() => onSelectCategory("all")}
            index={0}
            pill
            showIcon={false}
          />
          {categoryItems.map((item, index) => (
            <CategoryButton
              key={item.slug}
              slug={item.slug}
              name={item.name}
              icon={item.icon}
              active={category === item.slug}
              onClick={() => onSelectCategory(item.slug)}
              index={index + 1}
              pill
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="products-sidebar-sticky-wrap hidden lg:block">
      <aside
        className={`products-sidebar products-sidebar--desktop${expanded ? "" : " is-collapsed"}`}
      >
        <div className="products-sidebar__accent" aria-hidden />

        <div className="products-sidebar__head">
          <span className="products-sidebar__icon-wrap">
            <HiOutlineSquares2X2 />
          </span>
          {expanded && (
            <h2 className="products-sidebar__heading">Categories</h2>
          )}
          <button
            type="button"
            className="products-sidebar__toggle"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse categories" : "Expand categories"}
          >
            {expanded ? (
              <HiChevronDoubleLeft className="text-lg" />
            ) : (
              <HiChevronDoubleRight className="text-lg" />
            )}
          </button>
        </div>

        <div className="products-categories products-categories--stack">
          <CategoryButton
            slug={null}
            name="All Products"
            icon={HiOutlineSquares2X2}
            active={!category}
            onClick={() => onSelectCategory("all")}
            index={0}
            collapsed={!expanded}
            showIcon={!expanded}
          />
          {categoryItems.map((item, index) => (
            <CategoryButton
              key={item.slug}
              slug={item.slug}
              name={item.name}
              icon={item.icon}
              active={category === item.slug}
              onClick={() => onSelectCategory(item.slug)}
              index={index + 1}
              collapsed={!expanded}
            />
          ))}
        </div>
      </aside>
    </div>
  );
};

export default ProductsSidebar;