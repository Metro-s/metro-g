// The showcases: for each product that has one, its words and its screens.
// The page shows the newest live product (the first "live" one in the list in src/content/site.ts)
// that has a showcase here. To add a product's showcase, copy the folder src/showcase/anana, change it,
// and add a line for it below, like anana's.
import { products } from "../content/site";
import * as ananaContent from "./anana/content";
import AnanaHeroWindow from "./anana/HeroWindow.astro";
import AnanaProduct from "./anana/Product.astro";
import AnanaFeatures from "./anana/Features.astro";
import AnanaThumb from "./anana/Thumb.astro";

export const showcases: Record<string, { content: typeof ananaContent; HeroWindow: any; Product: any; Features: any; Thumb: any }> = {
  anana: { content: ananaContent, HeroWindow: AnanaHeroWindow, Product: AnanaProduct, Features: AnanaFeatures, Thumb: AnanaThumb },
};

const live = products.filter((p) => p.status === "live");
export const featured = live.find((p) => showcases[p.id]) ?? live[0];
if (live[0] && !showcases[live[0].id]) {
  console.warn(`[showcase] ${live[0].name} is live but has no showcase yet, so the page still shows ${featured.name}. Copy src/showcase/anana to src/showcase/${live[0].id} and add it in src/showcase/index.ts.`);
}
export const showcase = showcases[featured.id];
