
import { assets } from "../assets/assets";
import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const MissionVision = () => {
  const { t } = useTranslation();
   const { paragraph,subheading } = useStyles();
  return (
    <div className="container p-10 mx-auto flex justify-around items-center md:flex-row flex-col gap-10 ">
      <div className="capitalize w-[600px] text-center md:text-left">
        <h2 className={subheading}>{t("Mission.title")}</h2>
        <p className={paragraph}>
          {t("Mission.description")}  
        </p>
      </div>
      <div>
        <img
          src={assets.cosmetica}
          className="rounded-2xl w-[600px]"
          alt="cosmetica"
        />
      </div>
    </div>
  );
};

export default MissionVision;
