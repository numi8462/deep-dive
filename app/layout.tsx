import type { Metadata } from "next";
import { Providers } from "@/components/common/providers";
import "./globals.css";

const title = "딥다이브";
const description = "수심별로 헤엄치는 물고기를 눌러 알아보는 인터랙티브 바다 도감";

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${title}` },
  description,
  openGraph: { title, description, siteName: title, locale: "ko_KR", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
