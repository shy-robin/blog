"use client";

import { useEffect, useState } from "react";
import { ContactIcon } from "./contact-icon";

export function QQContact({
  urls,
}: {
  urls: { web: string; mobile: string; desktop: string };
}) {
  const [href, setHref] = useState(urls.web);
  useEffect(() => {
    setHref(
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
        ? urls.mobile
        : urls.desktop,
    );
  }, [urls.mobile, urls.desktop]);
  return (
    <a
      className="contact-icon-link"
      href={href}
      aria-label="QQ，尝试打开 QQ 应用"
    >
      <ContactIcon name="qq" />
    </a>
  );
}
