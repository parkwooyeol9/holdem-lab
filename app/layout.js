import "./styles/site.css";
import "./styles/guide.css";
import "./styles/lab.css";
import Providers from "@/components/Providers";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const SITE = "Holdem Lab";
const DESCRIPTION =
  "PokerBench 솔버 데이터로 훈련하고, 핸드랩으로 복기하고, 9맥스 캐주얼 라운지에서 플레이하는 홀덤 연구소.";

export const metadata = {
  metadataBase: new URL("https://holdem-lab-vr2s.vercel.app"),
  title: { default: `${SITE} · 홀덤 연구소 & 라운지`, template: `%s · ${SITE}` },
  description: DESCRIPTION,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${SITE} · 홀덤 연구소 & 라운지`,
    description: DESCRIPTION,
    url: "https://holdem-lab-vr2s.vercel.app",
    siteName: SITE,
    locale: "ko_KR",
    type: "website"
  }
};

export const viewport = { themeColor: "#142520" };

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip" href="#main">
          본문 바로가기
        </a>
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
