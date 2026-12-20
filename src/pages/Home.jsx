import React, { useEffect, useMemo } from "react";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import Banner from "../component/Banner";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productSlice.js";
import { toast } from "react-toastify";
import { removeErrors } from "../features/products/productSlice.js";
import Loader from "../component/Loader.jsx";
import PageTitle from "../component/PageTitle.jsx";
import FeatureStrip from "../component/home/FeatureStrip";
import CategorySection from "../component/home/CategorySection";
import ProductSection from "../component/home/ProductSection";
import PromoBanner from "../component/home/PromoBanner";
import PromoCards from "../component/home/PromoCards";
import FlashSale from "../component/home/FlashSale";
import WhyChooseUs from "../component/home/WhyChooseUs";
import BrandStrip from "../component/home/BrandStrip";
import Testimonials from "../component/home/Testimonials";
import NewsletterCTA from "../component/home/NewsletterCTA";
import {
  getTrendingProducts,
  getBestSellers,
  getNewArrivals,
  getFlashSaleProducts,
} from "../utils/homeProductHelpers";

const Home = () => {
  const dispatch = useDispatch();

  const { loading, products, error } = useSelector((state) => state.Products);

  useEffect(() => {
    dispatch(fetchProducts({ keyword: "" }));
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  const trending = useMemo(() => getTrendingProducts(products), [products]);
  const bestSellers = useMemo(() => getBestSellers(products), [products]);
  const newArrivals = useMemo(() => getNewArrivals(products), [products]);
  const flashSale = useMemo(() => getFlashSaleProducts(products, 4), [products]);

  return (
    <>
      <PageTitle title={"Home"} />
      {loading ? (
        <>
          <Navbar />
          <Loader variant="home" />
          <Footer />
        </>
      ) : (
        <>
          <Navbar />
          <Banner />
          <FeatureStrip />
          <CategorySection products={products} />
          <ProductSection
            eyebrow="Popular picks"
            title="Trending Now"
            description="Top-rated products shoppers are loving right now."
            products={trending}
          />
          <PromoCards />
          <ProductSection
            eyebrow="Top rated"
            title="Best Sellers"
            description="Most reviewed and trusted by our customers."
            products={bestSellers}
            variant="compact"
          />
          <FlashSale products={flashSale} />
          <PromoBanner />
          <ProductSection
            eyebrow="Just landed"
            title="New Arrivals"
            description="Fresh products added to our store."
            products={newArrivals}
            variant="compact"
          />
          <WhyChooseUs />
          <BrandStrip />
          <Testimonials />
          <NewsletterCTA />
          <Footer />
        </>
      )}
    </>
  );
};

export default Home;