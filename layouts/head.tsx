import React from "react";
import NextHead from "next/head";

import { siteConfig } from "@/config/site";

export const Head = ({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) => {
  const pageTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.name;
  const pageDescription = description ?? siteConfig.description;

  return (
    <NextHead>
      <title>{pageTitle}</title>
      <meta content={pageDescription} name="description" />

      <meta key="og:title" content={pageTitle} property="og:title" />
      <meta content={pageDescription} property="og:description" />
      <meta content="website" property="og:type" />
      <meta content={siteConfig.name} property="og:site_name" />
      <meta content="/logo.png" property="og:image" />

      <meta content="summary_large_image" name="twitter:card" />
      <meta content={pageTitle} name="twitter:title" />
      <meta content={pageDescription} name="twitter:description" />
      <meta content="/logo.png" name="twitter:image" />

      <meta content="#0B0F17" name="theme-color" />
      <meta
        key="viewport"
        content="viewport-fit=cover, width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        name="viewport"
      />
      <link href="/favicon.ico" rel="icon" />
    </NextHead>
  );
};
