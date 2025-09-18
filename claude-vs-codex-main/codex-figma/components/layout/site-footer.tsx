import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-card)]">
      <Container className="py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-base font-semibold mb-3">
              <Icon name="logo" className="h-6 w-6" />
              Alliatus
            </div>
            <p className="text-[var(--color-muted-contrast)]">Mastermind communities, organized. Build, grow and monetize your network.</p>
          </div>
          <FooterCol title="Product" links={["Features", "Pricing", "Changelog", "Roadmap"]} />
          <FooterCol title="Company" links={["About", "Careers", "Press", "Contact"]} />
          <FooterCol title="Resources" links={["Blog", "Docs", "Support", "Community"]} />
        </div>
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-muted-contrast)]">
          <p>© {new Date().getFullYear()} Alliatus Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Security</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold mb-3">{title}</div>
      <ul className="space-y-2 text-[var(--color-muted-contrast)]">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-[var(--color-card-foreground)]">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

