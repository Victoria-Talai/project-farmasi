import i18n from "i18next";
import { initReactI18next } from "react-i18next";
const resources = {
  ro: {
    translation: {
      menu: {
        logo: "TM",
        home: "Acasa",
        contacts: "Contacte",
        about: "Despre noi",
      },
      homepage: {
        title: "Talai Marcelia Consultation",
        description:
          "Oferim servicii de consultanță în vânzări și promovare produse online.",
        button: "Contactează-ne",
      },
      About: {
        us: "Experienta de 8 ani in vanzari directe cu rezultate dovedite",
        us2: "Fiecare proiect este realizat cu atentie la detalii, asigurand un standard inalt de calitate",
        us3: "Oferim suport tehnic si consultanta pe toata durata colaborarii",
      },
      banner: {
        title: "Despre Talai Marcelia Consulting",
        description:
          "O companie dedicata promovarii produselor prin consultanta profesionala si vanzari directe eficiente.",
        banner: {
          title: "Gata sa iti cresti vinzarile",
          description: "Contacteaza-ne pentru a afla cum putem sa te ajutam",
          button: "Contacteaza-ne Acum",
        },
        FromBanner: {
          title: "Gata sa iti cresti vinzarile",
          description: "Contacteaza-ne pentru a afla cum putem sa te ajutam",
        },
      },
      companyHistory: {
        title: "Consultantul principal",
        name: "Talai Marcelia",
        position: "Fondator & Consultant Principal",
        description:
          "Talai Marcelia este o profesionistă cu o experiență vastă în domeniul consultanței și vânzărilor directe. Cu o carieră dedicată promovării produselor de calitate, ea a fondat compania Talai  Marcelia Consulting pentru a oferi servicii de consultanță personalizate și eficiente.",
        yers: {
          title: "8+ ani de experiență",
          description: "Câștig mediu de 1000$",
        },
      },

      Mission: {
        title: "Misiunea noastră",
        description:
          "Să oferim servicii de consultanță și vânzări online de cea mai înaltă calitate, adaptate nevoilor clienților noștri.",
      },
      servicesAbout: {
        title: "Serviciile noastre",
        experience: {
          title: "Experiență vastă",
          description:
            "8 ani de experiență în domeniu, cu un portofoliu diversificat de proiecte finalizate cu succes.",
        },
        quality: {
          title: "Calitate garantată",
          description:
            "Fiecare proiect este realizat cu atenție la detalii, asigurând un standard înalt de calitate și satisfacție a clientului.",
        },
        support: {
          title: "Suport dedicat",
          description:
            "Oferim suport tehnic și consultanță pe toată durata colaborării.",
        },
      },
      WhoWeAre: {
        title: "Rezultatele Noastre în Cifre",
         result : {
            value: "8+",
            label: "Ani de experiență",
          },
         money: {
            value: "$1000",
            label: "Câștig mediu lunar",
          },
          quality:{
            value: "100%",
            label: "Vânzări directe",
          },
       
      },
      services: {
        title: "De ce sa alegi servicile noastre?",  
      description:"experienta de 8 ani in vanzari directe cu rezultate dovedite",
      },

contact:{
        title: "Ne gasesti si pe retelele sociale",
        name: "numele tau",
        email: "emailul tau",
        message: "Mesajul tau",
        button: "Trimite",
        messag: "Trimite-ne un mesaj",
},

      footer: {
        leftside: {
          logo: "TM",
          description:
            "Promovarea produselor prin consultanta si vanzari online. Ne dedicam pentru a oferi cele mai bune servicii clientilor nostri.",
        },
        contact: {
          title: "Contact",
          email: "Email:contact@talaimarcelia.ro",
          phone: "+40 123 456 789",
        },
        services: {
          title: "Servicii",
          comp: "Consultanta in vanzari",
          comp1: "promovare produse",
          comp2: "vnzari online",
          comp3: "suport clienti",
        },
        miniFooter: "©2025 Talai Marcelia Toate drepturile rezervate.",
      },
    },
  },
  // English translations
  en: {
    translation: {
      menu: {
        logo: "TM",
        home: "Home",
        contacts: "Contacts",
        about: "about",
      },

      homepage: {
        title: "Talai Marcelia Consultation",
        description:
          "We offer sales consulting and online product promotion services.",
        button: "Contact us",
      },
      About: {
        us: "8 years of experience in direct sales with proven results",
        us2: "Each project is executed with attention to detail, ensuring a high standard of quality",
        us3: "We provide technical support and consulting throughout the collaboration",
      },
      banner: {
        title: "About Talai Marcelia Consulting",
        description:
          "A company dedicated to product promotion through professional consulting and efficient direct sales.",
        banner: {
          title: "Ready to boost your sales",
          description: "Contact us to find out how we can help you",
          button: "Contact us Now",
        },
        FromBanner: {
          title: "Ready to boost your sales",
          description: "Contact us to find out how we can help you",
        },
      },
      companyHistory: {
        title: "Principal Consultant",
        name: "Talai Marcelia",
        position: "Founder & Principal Consultant",
        description:
          "Talai Marcelia is a professional with extensive experience in consulting and direct sales. With a career dedicated to promoting quality products, she founded Talai Marcelia Consulting to provide personalized and effective consulting services.",
        yers: {
          title: "8+ years of experience",
          description: "Average earnings of $1000",
        },
      },
      Mission: {
        title: "Our Mission",
        description:
          "To provide the highest quality consulting and online sales services, tailored to our clients' needs.",
      },
      servicesAbout: {
        title: "Our Services",
        description:
          "We specialize in consulting and promotion, with 8 years of experience in the field. We offer consulting and promotion services to the highest standards.",
        experience: {
          title: "Extensive Experience",
          description:
            "8 years of experience in the field, with a diverse portfolio of successfully completed projects.",
        },
        quality: {
          title: "Guaranteed Quality",
          description:
            "Each project is executed with attention to detail, ensuring a high standard of quality and client satisfaction.",
        },
        support: {
          title: "Dedicated Support",
          description:
            "We provide technical support and consulting throughout the collaboration.",
        },
      },
      WhoWeAre: {
        title: "Our Results in Numbers",
        results: [
          {
            value: "8+",
            label: "Years of Experience",
          },
          {
            value: "$1000",
            label: "Average Monthly Earnings",
          },
          {
            value: "100%",
            label: "Direct Sales",
          },
        ],
      },
      services: {
        title: "Why Choose Our Services?",
        description: "8 years of experience in direct sales with proven results",
      },
      contact: {
        title: "Find us on social media",
        name: "Your name",
        email: "Your email",
        message: "Your message",
        button: "Send",
        messag: "Send us a message",
      },

      footer: {
        leftside: {
          logo: "TM",
          description:
            "Promoting products through online consulting and sales. We are dedicated to providing the best services to our customers.",
        },
        contact: {
          title: "Contact",
          email: "Email:contact@talaimarcelia.ro",
          phone: "+40 123 456 789",
        },
        services: {
          title: "Services",
          comp: "Sales Consulting",
          comp1: "Product Promotion",
          comp2: "Online Sales",
          comp3: "Customer Support",
        },
        miniFooter: "©2025 Talai Marcelia All Right Reserved.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ro",
  interpolation: { escapeValue: false },
});
export default i18n;
