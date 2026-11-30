import Link from 'next/link';
import Logo from '@/components/shared/logo/logo';

/**
 * Same fixed viewport + background as the main tool.
 * Long copy scrolls inside the white card, not the page.
 */
export default function SitePageShell({
  children,
  backHref = '/',
  backLabel = '← Back to SpeakFlow tool',
}) {
  return (
    <div
      className="relative h-dvh w-full overflow-hidden bg-cover bg-center bg-no-repeat px-3 py-6 sm:px-5 sm:py-10 md:px-8 md:py-12 flex flex-col"
      style={{ backgroundImage: "url('/images/bg.webp')" }}
    >
      {/* Desktop only - same size/placement as home tool (no logo on mobile) */}
      <div className="pointer-events-auto absolute top-[20px] left-[50px] hidden md:block z-10">
        <Logo variant="color" eager />
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1 min-h-0 flex flex-col">
        <div className="rounded-2xl border-2 border-teal-700 bg-white shadow-lg overflow-hidden flex flex-col min-h-0 max-h-full h-full">
          <div className="flex-1 min-h-0 overflow-y-auto thin-scrollbar px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 flex flex-col gap-6 sm:gap-8 text-[var(--text-main,#0f1d2d)]">
            <Link
              href={backHref}
              className="text-sm text-[var(--accent2,#017683)] hover:text-[var(--text-main,#0f1d2d)] w-fit shrink-0"
            >
              {backLabel}
            </Link>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
