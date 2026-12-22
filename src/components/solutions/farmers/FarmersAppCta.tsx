"use client";

import { DownloadAppSection } from "@/components/DownloadAppSection";

interface Props {
  title: string;
  description: string;
  appStoreUrl: string;
  playStoreUrl: string;
  phoneImage: string;
  phoneAlt: string;
}

export default function FarmersAppCta(props: Props) {
  return <DownloadAppSection {...props} mobilePhoneImage="/solutions/farmers/app-phone-mobile.png" classPrefix="farmers-cta" variant="glass" />;
}
