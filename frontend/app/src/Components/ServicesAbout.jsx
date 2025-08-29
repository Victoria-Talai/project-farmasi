import { BiBarChartAlt2 } from "react-icons/bi";
import { FaBullhorn, FaChartLine } from "react-icons/fa";
import { useStyles } from "../AppContext/AppContext";

import { useTranslation } from "react-i18next";
const ServicesAbout = () => {
  const { t } = useTranslation();
      const { heading, paragraph } = useStyles();
  const about = [
    {
      icon: BiBarChartAlt2,
      title: t("servicesAbout.experience.title"),
      description: t("servicesAbout.experience.description"),
      bg: "bg-green-500",
    },
    {
      icon: FaBullhorn,
      title: t("servicesAbout.quality.title"),
      description: t("servicesAbout.quality.description"),
      bg: "bg-yellow-500",
    },
    {
      icon: FaChartLine,
      title: t("servicesAbout.support.title"),
      description: t("servicesAbout.support.description"),
      bg: "bg-blue-500",
    },
  ];

  return (
    <div className="p-20">
      <h1 className="text-3xl font-bold text-center mb-4 text-green-800">
        {t("servicesAbout.title")}
      </h1>
      <p className={`text-lg text-center mb-8 ${paragraph}`}>
        {t("servicesAbout.description")}
      </p>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        {about.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl shadow-md p-8 flex flex-col items-start w-full md:w-100 transition hover:scale-105 relative"
            style={{
              boxShadow: "-5px 0 0 0 rgba(34,197,94, 0 0 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div
              className={`mb-4 ml-1 p-3 rounded-full ${item.bg} text-white text-xl flex items-center justify-center shadow`}
              style={{ width: "48px", height: "48px" }}
            >
              <item.icon />
            </div>
            <div className="flex flex-col">
              <h2 className={`text-xl font-semibold mb-2 ${heading}`}>
                {item.title}
              </h2>
              <p className={paragraph}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesAbout;