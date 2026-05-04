
import HeroSlider from "./_components/HeroSlider/HeroSlider";
import FeaturesHome from "./_components/FeaturesHome/FeaturesHome";
import CategoriesHome from "./_components/CategoriesHome/CategoriesHome";
import DealsSection from "./_components/DealsSection/DealsSection";
import HomeProducts from "./_components/HomeProducts/HomeProducts";
import NewsletterSection from "./_components/NewsletterSection/NewsletterSection";
import FeaturesBar from "./_components/FeaturesBar/FeaturesBar";
export default function Home() {
  return (
    <>
      <HeroSlider />
      <FeaturesHome />
      <CategoriesHome />
      <DealsSection />
      <HomeProducts />
      <NewsletterSection />
    </>
  );
}
