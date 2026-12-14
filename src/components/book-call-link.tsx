"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { siteContent } from "@/content/site-content";
import { trackBookingClick, type BookingLocation } from "@/lib/analytics";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "children"> & {
  location: BookingLocation;
  children: ReactNode;
};

export function BookCallLink({ location, children, ...props }: Props) {
  return (
    <a
      {...props}
      href={siteContent.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackBookingClick(location)}
    >
      {children}
    </a>
  );
}
