import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="MAISON GHAZZI"
          navItems={[
            {
              name: "Collection",
              href: "#shop"
            },
            {
              name: "Savoir-Faire",
              href: "#team"
            },
            {
              name: "Volumes",
              href: "#pricing"
            },
            {
              name: "Clientele",
              href: "#testimonial"
            },
            {
              name: "Concierge",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="MAISON GHAZZI"
          note="Luxury Extrait de Parfum born in Morocco. Notes of the originals, crafted with rare botanicals and precious oud."
          columns={[
            {
              title: "Collection",
              links: [
                {
                  text: "Extrait de Parfum",
                  href: "#shop"
                },
                {
                  text: "Volume Options",
                  href: "#pricing"
                },
                {
                  text: "Artisanal Process",
                  href: "#team"
                }
              ]
            },
            {
              title: "Atelier",
              links: [
                {
                  text: "Client Impressions",
                  href: "#testimonial"
                },
                {
                  text: "Order Assistance & FAQ",
                  href: "#faq"
                },
                {
                  text: "WhatsApp Consultation",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Instagram @maison_ghazzi",
                  href: "https://instagram.com/maison_ghazzi"
                },
                {
                  text: "WhatsApp +212 620-370870",
                  href: "https://wa.me/212620370870"
                }
              ]
            }
          ]}
          copyright="© 2026 Maison Ghazzi Parfums. All rights reserved."
          wordmark={[
            "MAISON",
            "GHAZZI"
          ]}
        />
      </footer>
    </div>
  );
}
