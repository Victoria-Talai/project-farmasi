import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const FromBanner = () => {
 const { heading, paragraph } = useStyles();
  const { t } = useTranslation();
  return (
   
    <div
      className="bg-green-200 flex flex-col justify-center
     text-black text-center p-20 items-center">
      <h1 className={heading}>{t("banner.FromBanner.title")}</h1>
      <p className={paragraph}>{t("banner.FromBanner.description")}</p>
    </div>
    

  );
};

export default FromBanner;
