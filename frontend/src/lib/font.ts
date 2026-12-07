import localFont from "next/font/local";

const Ember = localFont({
  src: [
    { path: "../app/fonts/Amazon_Ember_RG.ttf", weight: "400", style: "normal" },
    { path: "../app/fonts/Amazon_Ember_BD.ttf", weight: "700", style: "normal" },
    // Add other weights as needed
  ],
  variable: "--font-ember",
  display: "swap",
  fallback: ["sans-serif", "arial"],
});

export { Ember };
