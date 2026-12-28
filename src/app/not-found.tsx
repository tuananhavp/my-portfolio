import SiteDocument from "@/app/SiteDocument";
import ButtonLink from "@/components/ButtonLink";
import { Locale_Path } from "@/constants/locale";
import { Page_Text } from "@/constants/text";

/** One page serves every unknown address, whatever language the visitor was reading, so it speaks both. */
export default function NotFound() {
  return (
    <SiteDocument locale="en">
      <div className="page-width flex min-h-[70vh] flex-col justify-center py-14">
        <h1 className="text-6xl font-extrabold tracking-tight text-accent md:text-8xl">404</h1>
        <p className="mt-6 text-xl">{Page_Text.notFound.en}</p>
        <p className="mt-2 text-xl text-muted" lang="vi">
          {Page_Text.notFound.vi}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={Locale_Path.en}>{Page_Text.backHome.en}</ButtonLink>
          <ButtonLink href={Locale_Path.vi} variant="secondary" lang="vi">
            {Page_Text.backHome.vi}
          </ButtonLink>
        </div>
      </div>
    </SiteDocument>
  );
}
