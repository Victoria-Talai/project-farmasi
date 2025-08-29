import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const Contacte = () => {
  const { t } = useTranslation();
  const { heading, paragraph } = useStyles();
  return (
    <div className="bg-green-800 p-20 text-white">
      <h1 className={heading}>{t("banner.banner.title")}</h1>
      <p className={paragraph}>{t("banner.banner.description")}</p>
      <button>{t("banner.banner.button")}</button>
    </div>
  );
};

export default Contacte;
