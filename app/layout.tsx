import type { Metadata } from "next";
import { Do_Hyeon, Gowun_Dodum } from "next/font/google";
import "./globals.css";

const doHyeon = Do_Hyeon({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const gowunDodum = Gowun_Dodum({
  variable: "--font-body",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "공주님의 곱셈 마법 계단",
  description: "하늘빛 클레이 세트에서 즐기는 두 자리 수 곱셈 연습",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${doHyeon.variable} ${gowunDodum.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
