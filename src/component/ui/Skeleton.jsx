import React from "react";
import "../../css/Skeleton.css";

export const Skeleton = ({
  className = "",
  style,
  as: Tag = "div",
  ...props
}) => (
  <Tag
    className={`skeleton ${className}`.trim()}
    style={style}
    aria-hidden="true"
    {...props}
  />
);

export const SkeletonText = ({ lines = 3, className = "" }) => (
  <div className={`skeleton-stack ${className}`.trim()}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className="skeleton-line"
        style={{ width: i === lines - 1 ? "72%" : "100%" }}
      />
    ))}
  </div>
);

export default Skeleton;