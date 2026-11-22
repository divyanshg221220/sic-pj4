import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/fold-hero.jpg";
import thin from "@/assets/fold-thin.jpg";
import camera from "@/assets/fold-camera.jpg";
import multitask from "@/assets/fold-multitask.jpg";
import durable from "@/assets/fold-durable.jpg";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Galaxy Z Fold Aura | Unfold the Extraordinary" },
      { name: "description", content: "Meet Galaxy Z Fold Aura: 8.9mm thin, 8-inch crease-free display, 200MP Galaxy AI camera and 6000mAh battery." },
      { property: "og:title", content: "Galaxy Z Fold Aura | Unfold the Extraordinary" },
      { property: "og:description", content: "The thinnest, smartest Galaxy foldable yet. Pre-order now." },
    ],
  }),
  component: Index,
});

const stats = [
  ["8.9mm", "Folded thinness"],
  ["8.0\"", "Crease-free main display"],
  ["200MP", "AI pro camera"],
  ["6000mAh", "Silicon-carbon battery"],
];

const features = [
  { img: thin, tag: "Design", title: "Thinner than ever. Stronger than ever.", body: "Aerospace titanium hinge and Armor aluminium frame in just 8.9mm folded and 226g — lighter than many bar phones." },
  { img: multitask, tag: "Galaxy AI", title: "One screen. Three apps. Zero limits.", body: "Drag, drop and split across an 8-inch canvas. Galaxy AI summarises, translates and drafts while you work." },
  { img: durable, tag: "Durability", title: "Built for rain, dust and real life.", body: "IP58 / IPX9 protection and Gorilla Glass Victus 3 — a foldable you never have to baby." },
];

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <img src={hero} alt="Galaxy Z Fold Aura in Champagne Gold, half unfolded" width={1920} height={1088} className="hero-zoom h-[88vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6">
          <div className="fade-up max-w-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">New · Galaxy Z Fold Aura</p>
            <h1 className="mt-4 text-5xl font-bold leading-tight md:text-7xl">Unfold the <span className="text-gold-gradient">extraordinary.</span></h1>
            <p className="mt-6 text-lg text-muted-foreground">A phone when you need it. A canvas when you want it. Intelligence everywhere.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/product" className="btn-pill bg-primary text-primary-foreground hover:bg-accent">Pre-order now</Link>
              <a href="#features" className="btn-pill border border-border hover:bg-secondary">Learn more</a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">From ₹1,64,999 · Free Galaxy Buds with pre-order</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <Reveal key={l} delay={i * 120} className="text-center">
              <p className="font-display text-3xl font-bold text-gold-gradient md:text-4xl">{v}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl space-y-24 px-6 py-24">
        {features.map((f, i) => (
          <Reveal key={f.title}>
            <div className={`grid items-center gap-12 md:grid-cols-2 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="overflow-hidden rounded-xl">
                <img src={f.img} alt={f.title} loading="lazy" width={1280} height={960} className="img-zoom-hover w-full" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold">{f.tag}</p>
                <h2 className="mt-3 text-4xl font-bold">{f.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{f.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="camera" className="relative">
        <img src={camera} alt="Triple camera module close-up" loading="lazy" width={1280} height={960} className="h-[80vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-16">
          <Reveal>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">ProVisual Camera</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold md:text-5xl">200MP. 100x Space Zoom. Nights that look like day.</h2>
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-4 text-sm">
            {[["200MP", "Wide"], ["50MP", "3x Periscope"], ["12MP", "Ultra-wide"]].map(([a, b]) => (
              <div key={b} className="rounded-lg border border-border bg-card/70 p-4 backdrop-blur"><p className="font-display text-2xl font-bold">{a}</p><p className="text-muted-foreground">{b}</p></div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-center text-4xl font-bold">Loved by early reviewers</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["“The crease is practically invisible. This is the foldable that finally feels finished.”", "Tech Review India"],
            ["“Thin enough to forget it's a foldable — until you open it.”", "Gadget Weekly"],
            ["“Galaxy AI on an 8-inch screen changes how I work on the go.”", "Priya S., early user"],
          ].map(([q, a], i) => (
            <Reveal key={a} delay={i * 150}>
              <figure className="h-full rounded-xl border border-border bg-card p-8 transition-transform duration-500 hover:-translate-y-2">
                <blockquote className="text-lg">{q}</blockquote>
                <figcaption className="mt-4 text-sm text-gold">— {a}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-24 max-w-7xl px-6">
        <Reveal>
        <div className="rounded-2xl bg-card p-12 text-center">
          <h2 className="text-4xl font-bold">Ready to <span className="text-gold-gradient">unfold</span>?</h2>
          <p className="mt-4 text-muted-foreground">Pre-order today and get up to ₹15,000 trade-in bonus.</p>
          <Link to="/product" className="btn-pill mt-8 bg-primary text-primary-foreground hover:bg-accent">Choose your Fold</Link>
        </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}
