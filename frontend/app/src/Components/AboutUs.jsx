import { assets } from "../assets/assets";
import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const AboutUs = () => {
   const { t, } = useTranslation();
  const { heading, paragraph } = useStyles();
  const about = [
    {
      description:
      t("About.us"),
    },
    {
      description2:
        t("About.us2"),
    },
    {
      description3:
        t("About.us3"),
    },
  ];
  return (
    <div className="px-10 py-10 pb-10 flex flex-row items-center justify-center gap-10">
      <img
        src={assets.cabinet}
        className="w-[500px] rounded-2xl"
        alt="cabinet"
      />
      <div className="flex flex-col items-center justify-center gap-10 px-10 py-10">
        <h1 className={`text-2xl capitalize ${heading}`}>
          strategii eficiente de vanzare
        </h1>
        <div className={`text-base text-center ${paragraph}`}>
        {          about.map((item, index) => (
            <p key={index} className="mb-4">
              {item.description}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
