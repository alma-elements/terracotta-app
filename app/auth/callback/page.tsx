"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { withBase } from "@/lib/base";
export default function AuthCallback() {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    import("@/lib/wix/bookings").then(async (m) => {
      const ok = await m.completeLogin();
      if (!ok) return setFailed(true);
      const back = new URLSearchParams(location.search).get("originalUri") || "/profile/";
      location.replace(withBase(back.startsWith("/") ? back : "/profile/"));
    }).catch(() => setFailed(true));
  }, []);
  return <main id="main" className="px-5 py-16 text-center">{failed ? <p>Sign-in didn&apos;t complete. <a className="underline" href={withBase("/profile/")}>{t("common.retry")}</a></p> : <p aria-busy="true">{t("common.loading")}</p>}</main>;
}
