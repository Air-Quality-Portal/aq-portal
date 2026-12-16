"use client";

import { AppLinkStyled } from "@/app/components/AppLink";

export function BackToCatalogLink({
  href,
  label = "Back to Data Catalog",
}: {
  href: string;
  label?: string;
}) {
  return (
    <AppLinkStyled href={href} variant="text" className="display-inline-flex padding-y-3">
      <span aria-hidden="true" className="margin-right-1">
        &larr;
      </span>
      {label}
    </AppLinkStyled>
  );
}
