import NewsLetter from "../Components/NewsLetter";
import MainBanner from "../Components/MainBanner";

import Servicies from "../Components/Servicies";
import AboutUs from "../Components/AboutUs";
const Home = () => {
  return (
    <div>
      <div className="mx-auto ">
        <MainBanner />
      </div>
      <div className="pt-[20px] md:pt-[60px] lg:pt-[80px] container mx-auto">
        <Servicies />
      </div>
      <div className="pt-[20px] md:pt-[60px] lg:pt-[80px] container mx-auto">
        <AboutUs />
      </div>
      <div className="bg-green-800 mx-auto">
        <NewsLetter />
      </div>
    </div>
  );
};

export default Home;
