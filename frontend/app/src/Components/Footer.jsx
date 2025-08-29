import { Link } from "react-router";
import { assets } from "../assets/assets";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  const linkSections = [
    {
      title: t("footer.contact.title"),
      links: [t("footer.contact.email"), t("footer.contact.phone")],
    },
    {
      title: t("footer.services.title"),
      links: [
        t("footer.services.comp"),
        t("footer.services.comp1"),
        t("footer.services.comp2"),
        t("footer.services.comp3"),
      ],
    },
  ];

  return (
    <div className="bg-gray-500/30">
      <div className="flex flex-col md:flex-row container mx-auto items-center justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
        <div>
          <img
            className="w-34 mx-6 md:w-32"
            src={assets.logo}
            alt="dummyLogoColored"
          />
          <p className="max-w-[410px] mx-6">{t("footer.leftside.description")}</p>
        </div>
        <div className="flex flex-wrap justify-between w-full md:w-[45%] items-center gap-5 mx-6">
          {linkSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2 mx-3">
                {section.title}
              </h3>
              <ul className="text-sm space-y-1 mx-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link to="/" className="hover:underline transition">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="py-4 flex-row flex justify-center items-center flex-wrap text-sm md:text-base text-center text-gray-500/80">
        {t("footer.miniFooter")}
      </p>
    </div>
  );
};
export default Footer;

