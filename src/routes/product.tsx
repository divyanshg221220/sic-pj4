import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/fold-hero.jpg";
import thin from "@/assets/fold-thin.jpg";
import camera from "@/assets/fold-camera.jpg";
import durable from "@/assets/fold-durable.jpg";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Buy Galaxy Z Fold Aura | Specs, Colours & Price" },
      { name: "description", content: "Choose colour and storage for Galaxy Z Fold Aura and see full specifications." },
      { property: "og:title", content: "Buy Galaxy Z Fold Aura" },
      { property: "og:description", content: "Pick your colour and storage. Pre-order with free Galaxy Buds." },
    ],
  }),
  component: Product,
});

const images = [hero, camera, thin, durable];
const colours = ["Champagne Gold", "Titan Black", "Glacier Silver"];
const storage = [["12GB + 256GB", 164999], ["12GB + 512GB", 176999], ["16GB + 1TB", 199999]] as const;
const specs = [
  ["Main display", "8.0\" Dynamic AMOLED 2X, 2K, 1–120Hz, 2600 nits"],
  ["Cover display", "6.5\" AMOLED, 21:9, 120Hz"],
  ["Processor", "Snapdragon 8 Elite for Galaxy"],
  ["Rear camera", "200MP wide + 50MP 3x periscope + 12MP ultra-wide"],
  ["Front cameras", "10MP cover + 10MP inner"],
  ["Battery", "6000mAh, 66W wired, 50W wireless"],
  ["Dimensions", "Folded 8.9mm · Unfolded 4.3mm · 226g"],
  ["Durability", "IP58 / IPX9, Armor Aluminium, Titanium hinge"],
  ["Software", "One UI 8 with Galaxy AI, 7 years of updates"],
];
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function Product() {
  const [img, setImg] = useState(0);
  const [colour, setColour] = useState(colours[0]);
  const [s, setS] = useState(0);
  const [added, setAdded] = useState(false);
  const sel = storage[s]!;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:grid-cols-2">
        <Reveal>
        <div>
          <img src={images[img]} alt="Galaxy Z Fold Aura" width={1280} height={960} className="aspect-[4/3] w-full rounded-xl object-cover transition-opacity duration-500" />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((src, i) => (
              <button key={i} onClick={() => setImg(i)} className={`overflow-hidden rounded-lg border-2 transition-transform duration-300 hover:scale-105 ${i === img ? "border-gold" : "border-transparent"}`}>
                <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        </Reveal>
        <Reveal delay={150}>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Pre-order</p>
          <h1 className="mt-2 text-4xl font-bold">Galaxy Z Fold Aura</h1>
          <p className="mt-2 text-muted-foreground">★★★★★ 4.9 · 1,284 early reviews</p>

          <p className="mt-8 text-sm font-semibold">Colour: <span className="text-muted-foreground">{colour}</span></p>
          <div className="mt-3 flex flex-wrap gap-2">
            {colours.map((c) => (
              <button key={c} onClick={() => setColour(c)} className={`btn-pill border py-2 ${c === colour ? "border-gold bg-secondary" : "border-border"}`}>{c}</button>
            ))}
          </div>

          <p className="mt-6 text-sm font-semibold">Storage</p>
          <div className="mt-3 grid gap-2">
            {storage.map(([label, price], i) => (
              <button key={label} onClick={() => setS(i)} className={`flex justify-between rounded-lg border p-4 text-left ${i === s ? "border-gold bg-secondary" : "border-border"}`}>
                <span>{label}</span><span className="font-semibold">{inr(price)}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-card p-6">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="font-display text-3xl font-bold">{inr(sel[1])}</p>
            <p className="mt-1 text-sm text-gold">or {inr(Math.round(sel[1] / 24))}/month · 24-month no-cost EMI</p>
            <button onClick={() => setAdded(true)} className="btn-pill mt-6 w-full bg-primary text-primary-foreground hover:bg-accent">
              {added ? "✓ Added to cart" : "Pre-order now"}
            </button>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              <li>✓ Free Galaxy Buds3 Pro with pre-order</li>
              <li>✓ Up to ₹15,000 trade-in bonus</li>
              <li>✓ Free delivery & 1-year Care+</li>
            </ul>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
        <h2 className="text-3xl font-bold">Specifications</h2>
        <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
          {specs.map(([k, v]) => (
            <div key={k} className="grid gap-2 p-5 md:grid-cols-3">
              <dt className="text-muted-foreground">{k}</dt><dd className="md:col-span-2">{v}</dd>
            </div>
          ))}
        </dl>
        </Reveal>
      </section>
      <SiteFooter />
    </div>
  );
}
