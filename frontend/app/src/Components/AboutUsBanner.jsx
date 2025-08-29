
import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const AboutUsBanner = () => {
const { t } = useTranslation();
   const { heading, paragraph } = useStyles();
  return (
    <div className='bg-green-200 mx-auto text-center p-20'>
        <h1 className={heading}>{t("banner.title")}</h1>
        <p className={paragraph}>{t("banner.description")}</p>
    </div>
  );
};

export default AboutUsBanner;
