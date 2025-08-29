import { assets } from "../assets/assets";
import { useStyles } from "../AppContext/AppContext";
import { t } from "i18next";

const CompanyHistory = () => {
  const { subheading, paragraph } = useStyles();
  return (
    <section className="p-20 container mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Imaginea */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={assets.imgEvenimente2}
            alt="evenimente"
            className="rounded-xl h-[600px] w-full object-cover"
            style={{ minHeight: 320 }}
          />
        </div>
        {/* Informații */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <header>
            <h2 className={`${subheading} text-green-800 mb-2`}>
             {t("companyHistory.title")}
            </h2>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {t("companyHistory.name")}
            </h3>
            <h4 className="text-md text-gray-600 mb-4 italic">
              {t("companyHistory.position")}
            </h4>
          </header>
          <p className={`${paragraph} text-gray-700 mb-4`}>
            {t("companyHistory.description")}
          </p>
          <div className="flex flex-row gap-6 mt-4 justify-center items-center">
            <div className="bg-green-200 text-green-700 font-bold text-xl px-8 py-4 rounded-2xl shadow flex flex-col items-center min-w-[120px]">
              8+
              <span className="block text-base font-normal mt-1">
                {t("companyHistory.yers.title")}
              </span>
            </div>
            <div className="bg-orange-200 text-orange-700 font-bold text-xl px-8 py-4 rounded-2xl shadow flex flex-col items-center min-w-[120px]">
              $1000
              <span className="block text-base font-normal mt-1">
                {t("companyHistory.yers.description")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;
