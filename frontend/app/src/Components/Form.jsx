import { useTranslation } from "react-i18next";
const Form = () => {
  const { t } = useTranslation();
  return (
    <form className="flex flex-col items-center text-sm pt-[20px] md:pt-[60px] lg:pt-[80px] pb-[20px] md:pb-[60px] lg:pb-[80px]">
      <h2 className="text-2xl text-black/80 mb-10 text-center">
        {t("contact.messag")}
      </h2>
      <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px]">
        <div className="w-full">
          <label className="text-black/70" htmlFor="name">
            {t("contact.name")}
          </label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            id="name"
            required
            placeholder={t('contact.name')}
          />
        </div>
        <div className="w-full">
          <label className="text-black/70" htmlFor="email">
            {t("contact.email")}
          </label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="email"
            placeholder={t("contact.email")}
            id="email"
            required
          />
        </div>
      </div>

      <div className="mt-6 w-[350px] md:w-[700px]">
        <label className="text-black/70" htmlFor="message">
          Message
        </label>
        <textarea
          className="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300"
          id="message"
          placeholder={t("contact.message")}
          required>
          </textarea>
      </div>
      <button
        type="submit"
        className="mt-5 bg-green-700 text-white h-12 w-56 px-4 rounded active:scale-95 transition">
      {t("contact.button")}
      </button>
    </form>
  );
};

export default Form;
