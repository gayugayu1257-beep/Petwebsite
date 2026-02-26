import DogBanner from "../components/DogBanner";
import ShopByPet from "../components/ShopByPet";
// import TopRated from "../components/TopRated";
import HeroBanner from "../components/HeroBanner";
import PromoStrip from "../components/PromoStrip";
import PetServices from "../components/PetServices";


function Home() {
  return (
    <>
      <DogBanner />
      <ShopByPet />
      {/* <TopRated /> */}
      <HeroBanner />
      <PromoStrip />
      <PetServices />
     {/* later: categories, products, etc */}
      
    </>
  );
}

export default Home;