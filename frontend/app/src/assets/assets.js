// aici adaugam toate imaginile si fisierele statice
import logo from "./logo.png";
import cabinet from "./cabinet.jpg";
import cosmetica from "./cosmetica.jpg";
import homepage from "./home-page-img.png";
import nutriplus from "./nutriplus.jpg";
import imgEvenimente from "./img-eveniment.png";
import imgEvenimente2 from "./img2-eveniment.png";
import imgEvenimente3 from "./img3-eveniment.png";

// aici exportam toate imaginile si fisierele statice
export const assets = {
  logo,
  cabinet,
  cosmetica,
  homepage,
  nutriplus,
  imgEvenimente,
  imgEvenimente2,
  imgEvenimente3,
};
export const categories = [
  {
    text: "Organic veggies",
    path: "Vegetables",
    bgColor: "#FEF6DA",
  },
  {
    text: "Fresh Fruits",
    path: "Fruits",
    bgColor: "#FEE0E0",
  },
  {
    text: "Cold Drinks",
    path: "Drinks",
    bgColor: "#F0F5DE",
  },
  {
    text: "Instant Food",
    path: "Instant",
    bgColor: "#E1F5EC",
  },
  {
    text: "Dairy Products",
    path: "Dairy",
    bgColor: "#FEE6CD",
  },
  {
    text: "Bakery & Breads",
    path: "Bakery",
    bgColor: "#E0F6FE",
  },
  {
    text: "Grains & Cereals",
    path: "Grains",
    bgColor: "#F1E3F9",
  },
];

export const testimonials = [
  {
    name: "John Doe",
    text: "Great service and fresh products!",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Jane Smith",
    text: "I love the variety of organic options available.",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Alice Johnson",
    text: "Fast delivery and excellent customer support.",
    image: "https://via.placeholder.com/150",
  },
];
export const newsletter = {
  title: "Subscribe to our Newsletter",
  description: "Get the latest updates and offers directly in your inbox.",
  buttonText: "Subscribe Now",
};
export const mainBanner = {
  title: "Welcome to Our Organic Store",
  subtitle: "Fresh, Healthy, and Organic Products Delivered to You",
  buttonText: "Shop Now",
  image: "https://via.placeholder.com/800x400",
};
export const products = [
  {
    name: "Organic Apple",
    category: "Fruits",
    price: 1.5,
    offerPrice: 1.2,
    rating: 4.5,
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Fresh Carrot",
    category: "Vegetables",
    price: 0.8,
    offerPrice: 0.6,
    rating: 4.0,
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Cold Pressed Juice",
    category: "Drinks",
    price: 3.0,
    offerPrice: 2.5,
    rating: 4.8,
    image: "https://via.placeholder.com/150",
  },
];
export const benefits=[
  {
    title: "Freshness Guaranteed",
    description: "We ensure that all our products are fresh and organic.",
   
  },
  {
    title: "Fast Delivery",
    description: "Get your orders delivered quickly and efficiently.",
   
  },
  {
    title: "Customer Support",
    description: "Our support team is here to help you with any queries.",
   
  },
]