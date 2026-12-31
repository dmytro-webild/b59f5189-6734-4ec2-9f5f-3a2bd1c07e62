import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="AutoSkippy"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact-dark-form-card"
            }
          ]}
          cta={{
            text: "Get Started",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="white" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="AutoSkippy"
          wordmark="AutoSkippy."
          columns={[
            {
              title: "Service",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Get Started",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About",
                  href: "#"
                },
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Contact",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Account & Legal",
              links: [
                {
                  text: "Customer Login",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Service Agreement",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 AutoSkippy. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
