import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { SiteHeader } from "./SiteHeader";
import "./PageShell.css";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
};

export function PageShell({ eyebrow, title, lead, children }: Props) {
  return (
    <div className="shell">
      <SiteHeader />

      <section className="shell__hero">
        <div className="container">
          <p className="shell__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="shell__lead">{lead}</p>
        </div>
      </section>

      <main className="shell__main">
        <div className="container">{children}</div>
      </main>

      <Footer />
    </div>
  );
}
