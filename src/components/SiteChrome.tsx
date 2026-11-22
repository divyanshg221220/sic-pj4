import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-xl font-bold tracking-[0.3em]">SAMSUNG</Link>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <Link to="/" hash="features" className="hover:text-foreground">Features</Link>
          <Link to="/" hash="camera" className="hover:text-foreground">Camera</Link>
          <Link to="/product" className="hover:text-foreground">Specs & Buy</Link>
        </nav>
        <Link to="/product" className="btn-pill bg-primary py-2 text-primary-foreground hover:bg-accent">Pre-order</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 text-sm text-muted-foreground md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.3em] text-foreground">SAMSUNG</p>
          <p className="mt-3">Galaxy Z Fold Aura — a concept launch page.</p>
        </div>
        <div><p className="font-semibold text-foreground">Shop</p><p className="mt-2">Smartphones</p><p>Offers</p><p>Trade-in</p></div>
        <div><p className="font-semibold text-foreground">Support</p><p className="mt-2">Contact us</p><p>Warranty</p><p>Order status</p></div>
        <div><p className="font-semibold text-foreground">About</p><p className="mt-2">Sustainability</p><p>Newsroom</p><p>Careers</p></div>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">© 2026 Samsung Electronics. Samsung Innovation Campus — Project 4.</p>
    </footer>
  );
}
