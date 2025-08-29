import { useTranslation } from "react-i18next";
import { useStyles } from "../AppContext/AppContext";

const NewsLetter = () => {
  const { t } = useTranslation();
    const { heading, paragraph } = useStyles();
  return (
    <div className='bg-green-800 flex flex-col items-center justify-center text-white p-8 rounded-lg'>
        <h1 className={`${heading} text-white`}>{t("banner.banner.title")}</h1>
        <p className={`${paragraph} text-white`}>{t("banner.banner.description")}</p>
        <button className='bg-[#4c956c] px-4 py-3 rounded-2xl mt-8'>
           {t("banner.banner.button")}
        </button>
    </div>
  )
}

export default NewsLetter