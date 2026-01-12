import React from "react";
import CMSLayoutWrapper from "@/components/cms/CMSLayoutWrapper";

export default function CMSLayout({ children }: { children: React.ReactNode }) {
  return <CMSLayoutWrapper>{children}</CMSLayoutWrapper>;
}
