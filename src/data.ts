import { Chapter, Flavor } from "./types";
import flavorPistachioImg from "./assets/images/flavor_pistachio_1784449793757.jpg";
import flavorCaramelImg from "./assets/images/flavor_caramel_1784449803763.jpg";
import flavorStrawberryImg from "./assets/images/flavor_strawberry_1784449815122.jpg";

export const FLAVORS: Flavor[] = [
  {
    id: "pistachio",
    name: "Roasted Pistachio",
    story: "Hand-picked from Bronte, roasted slowly to release a deep, earthy warmth that lingers like a soft memory.",
    ingredients: ["Roasted Bronte Pistachios", "Jersey Milk", "Sea Salt"],
    pairing: "A crisp white wine or a double espresso.",
    temperature: "-12°C",
    origin: "Sicily, Italy",
    image: flavorPistachioImg,
    notes: "Earthy, Nutty, Velvety",
    color: "#7DA081"
  },
  {
    id: "caramel",
    name: "Salted Caramel",
    story: "Butter-browned sugar, melted until the exact moment of transformation, balanced with flakes of Maldon sea salt.",
    ingredients: ["Browned Butter", "Maldon Sea Salt", "Muscovado Sugar"],
    pairing: "Warm apple crumble or a dark stout.",
    temperature: "-11.5°C",
    origin: "Cornwall, UK",
    image: flavorCaramelImg,
    notes: "Sweet, Salty, Rich",
    color: "#D8A35F"
  },
  {
    id: "strawberry",
    name: "Wild Strawberry",
    story: "Small, intense berries harvested at peak sweetness, blended with thick double cream for a taste of pure summer.",
    ingredients: ["Wild Strawberries", "Double Cream", "Elderflower"],
    pairing: "Fresh mint or a glass of Champagne.",
    temperature: "-12.5°C",
    origin: "Leeds, UK",
    image: flavorStrawberryImg,
    notes: "Bright, Fruity, Floral",
    color: "#F8AFC9"
  }
];

export const CHAPTERS: Chapter[] = [
  {
    id: "morning",
    title: "Morning",
    description: "The gentle awakening. Flavours that mirror the first light.",
    flavors: [FLAVORS[2]]
  },
  {
    id: "afternoon",
    title: "Afternoon",
    description: "The golden stillness. Moments of pause and reflection.",
    flavors: [FLAVORS[0]]
  },
  {
    id: "evening",
    title: "Golden Hour",
    description: "The long shadows. Richer textures for the fading light.",
    flavors: [FLAVORS[1]]
  }
];
