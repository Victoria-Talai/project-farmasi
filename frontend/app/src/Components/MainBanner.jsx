
import { useTranslation } from "react-i18next";
import { useStyles } from "../AppContext/AppContext";

const MainBanner = () => {
   const { heading, paragraph } = useStyles();
  const { t } = useTranslation();
  return (
    <div className="main-banner px-4 py-8 relative rounded-lg text-center">
      <div className="absolute inset-0 bg-banner opacity-55 rounded-lg img-background"></div>
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="flex flex-col flex-wrap items-center justify-center mt-32 bg-white rounded-2xl opacity-90">
          <h1 className={heading}>
         {t("homepage.title")}
          </h1>
          <p className={paragraph}>
           {t("homepage.description")}
          </p>
          <div className="btn mt-10 mb-10">
            <button className="bg-[#4c956c] text-white px-6 py-3 rounded-lg flex items-center justify-center hover:bg-blue-600 transition duration-300">
         {t("homepage.button")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
