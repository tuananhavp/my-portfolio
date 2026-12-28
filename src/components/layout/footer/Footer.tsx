"use client";
import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import ButtonLink from "@/components/ButtonLink";
import CopyEmailButton from "@/components/CopyEmailButton";
import IconNavigation from "@/components/IconNavigation";
import { useText } from "@/components/layout/LocaleProvider";
import { Email, Icon_Navigation, Owner_Name } from "@/constants";
import { Page_Text } from "@/constants/text";

const Footer = ({ year }: { year: number }) => {
  const t = useText();

  return (
    <footer id="contact" className="bg-surface">
      <div className="page-width pb-8 pt-16 md:pt-20">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{t(Page_Text.contactTitle)}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t(Page_Text.contact)}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${Email}`} className="wrap-anywhere">
            <MdOutlineEmail className="shrink-0 text-xl" aria-hidden="true" />
            {Email}
          </ButtonLink>
          <CopyEmailButton />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted">
            &copy; {year} {Owner_Name}. {t(Page_Text.rights)}
          </p>
          <div className="-ml-2.5 flex sm:-mr-2.5 sm:ml-0">
            {Icon_Navigation.map((item) => (
              <IconNavigation key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
