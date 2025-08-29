import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
    const WhoWeAre = () => {
      const { t } = useTranslation();
         const { heading, span } = useStyles();
      return (
        <div className="bg-green-800 p-10">
          <h1 className={`${heading} text-center text-white`}>{t("WhoWeAre.title")}</h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            {/* Ani de experiență */}
            <div className="px-10 py-8 flex flex-col items-center">
              <span className="text-4xl font-extrabold text-green-950 mb-2">{t("WhoWeAre.result.value")}</span>
              <span className={span}>{t("WhoWeAre.result.label")} </span>
            </div>
            {/* Câștig mediu lunar */}
            <div className="px-10 py-8 flex flex-col items-center">
              <span className="text-4xl font-extrabold text-orange-600 mb-2">{t("WhoWeAre.money.value")}</span>
              <span className={span}>{t("WhoWeAre.money.label")} </span>
            </div>
            {/* Vânzări directe */}
            <div className="px-10 py-8 flex flex-col items-center">
              <span className="text-4xl font-extrabold text-blue-600 mb-2">{t("WhoWeAre.quality.value")}</span>
              <span className={span}>{t("WhoWeAre.quality.label")}</span>
            </div>
          </div>
        </div>
      );
    };
    
    export default WhoWeAre;

