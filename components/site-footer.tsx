import Link from 'next/link';
import { BrandMark } from '@/components/brand-mark';
import type { CompanyIdentity, Subsidiary } from '@/lib/cms-types';

interface SiteFooterProps {
  company: CompanyIdentity;
  subsidiaries: Subsidiary[];
}

export function SiteFooter({ company, subsidiaries }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0E1012] text-[#F5F2EC]">
      <div className="mx-auto max-w-[1320px] px-6 py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3.5 font-serif text-3xl font-normal tracking-tight text-[#F5F2EC]"
            >
              <BrandMark size="lg" className="transition-transform duration-300 group-hover:scale-[1.04]" />
              <span>{company.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-7 text-[#A8A298]">
              {company.headquarters} · Established {company.foundedYear}. An independent permanent-capital holding institution building enduring industrial operating companies.
            </p>
            <div className="h-px w-12 bg-[#C69763]/70" aria-hidden="true" />
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.08em] text-[#C69763]">
              Operating Subsidiaries
            </h3>
            <ul className="space-y-3 text-sm text-[#C8C2B8]">
              {subsidiaries.map((sub) => (
                <li key={sub.id}>
                  <Link
                    href={`/subsidiaries/${sub.slug}`}
                    className="transition-colors hover:text-[#F5F2EC] underline-offset-4 hover:underline decoration-[#C69763]"
                  >
                    {sub.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.08em] text-[#C69763]">
              Institution
            </h3>
            <ul className="space-y-3 text-sm text-[#C8C2B8]">
              <li>
                <Link href="/#story" className="transition-colors hover:text-[#F5F2EC]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/#timeline" className="transition-colors hover:text-[#F5F2EC]">
                  Historical Chronicle
                </Link>
              </li>
              <li>
                <Link href="/#vision" className="transition-colors hover:text-[#F5F2EC]">
                  2035 Mandate & Governance
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="font-medium text-[#E4C29B] transition-colors hover:text-[#F5F2EC]"
                >
                  Content Studio (CMS)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#8D877E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>Bahnhofstrasse 42, Zurich · One Federal Street, Boston</p>
        </div>
      </div>
    </footer>
  );
}
