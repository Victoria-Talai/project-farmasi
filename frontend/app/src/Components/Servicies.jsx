import React from "react";
import { PiLightning } from "react-icons/pi";
import { HiMiniUserGroup } from "react-icons/hi2";
import { MdAttachMoney } from "react-icons/md";
import { useStyles } from "../AppContext/AppContext";
import { useTranslation } from "react-i18next";
const Servicies = () => {
  const { t } = useTranslation();
    const { heading, paragraph ,subheading} = useStyles();
  const services = [
    {
      icon: <PiLightning className="text-2xl text-white" />,
      title: t("servicesAbout.experience.title"),
      description:
       t("servicesAbout.experience.description"),
      bg: "bg-red-400",
    },
    {
      icon: <MdAttachMoney className="text-2xl text-white" />,
      title: t("servicesAbout.quality.title"),
      description:
       t("servicesAbout.quality.description"),
      bg: "bg-yellow-400",
    },
    {
      icon: <HiMiniUserGroup className="text-2xl text-white" />,
      title: t("servicesAbout.support.title"),
      description:
        t("servicesAbout.support.description"),
      bg: "bg-blue-400",
    },
  ];
  return (
    <div className="mt-80">
      <h1 className={`${heading} text-center`}>
        {t("services.title")}
      </h1>
      <p className={`${paragraph} text-center`}>
        {t("services.description")}
      </p>
      <div className="px-10 py-10 text-center flex flex-row justify-center items-center">
        {services.map((service, index) => (
          <div
            className="items-center bg-white p-4 m-2 rounded-lg shadow-lg flex flex-col transition hover:scale-105 relative"
            key={index}>
            <div
              className={`mb-2 flex items-center justify-center rounded-full w-14 h-14 mx-auto ${service.bg}`}>
              {service.icon}
            </div>
            <h2 className={`font-bold capitalize ${subheading}`}>
              {service.title}
            </h2>
            <p className={paragraph}>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Servicies;
