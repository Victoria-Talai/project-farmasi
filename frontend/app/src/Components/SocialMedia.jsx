import { FaFacebook } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

const SocialMedia = () => {
  const socialMediaLinks = [
    {
      icon: <FaFacebook className="text-blue-600" />,
      url: "https://www.facebook.com",
      bg: "bg-blue-100",
      label: "Facebook",
    },
    {
      icon: <FaInstagram className="text-pink-500" />,
      url: "https://www.instagram.com",
      bg: "bg-pink-100",
      label: "Instagram",
    },
    {
      icon: <AiFillTikTok className="text-black" />,
      url: "https://www.tiktok.com",
      bg: "bg-gray-100",
      label: "TikTok",
    },
  ];
  const { t } = useTranslation();
  return (
    <div className="py-6 mt-2 bg-white rounded-2xl shadow-xl max-w-xl mx-auto mb-10">
      <h2 className="text-2xl font-bold text-black text-center mb-6">{t("contact.title")}</h2>
      <div className="flex flex-row justify-center items-center gap-10">
        {socialMediaLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-16 h-16 ${link.bg} rounded-lg flex flex-col items-center justify-center shadow-lg`}
            aria-label={link.label}
          >
            <span className="text-3xl mb-1">{link.icon}</span>
            <span className="text-xs text-gray-900 mt-1">{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialMedia;