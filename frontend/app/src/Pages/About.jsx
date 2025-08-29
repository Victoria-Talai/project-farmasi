import AboutUsBanner from "../Components/AboutUsBanner";
import CompanyHistory from "../Components/CompanyHistory";
import MissionVision from "../Components/MissionVision";
import WhoWeAre from "../Components/WhoWeAre";
import ServicesAbout from "../Components/ServicesAbout";
const About = () => {
  return (
    <>
      <AboutUsBanner />
      <div className="pt-[20px] pb-[20px] md:pt-[60px] lg:pt-[80px]">
        <MissionVision />
        <CompanyHistory />
        <WhoWeAre />
        <ServicesAbout />
      </div>
    </>
  );
};

export default About;
