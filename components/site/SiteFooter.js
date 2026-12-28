import Link from "next/link";
import { SECTIONS } from "@/lib/sections";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <Link className="site-brand" href="/">
          <span aria-hidden="true">♠</span> Holdem Lab
        </Link>
        <nav aria-label="바닥글 메뉴">
          {SECTIONS.map(([href, , label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <a href="https://saetgangstudio.vercel.app/">샛강 스튜디오</a>
        </nav>
        <p>Holdem Lab · 샛강 스튜디오 시제품 · 연구소 기록은 이 브라우저에만 저장되며 모든 칩은 플레이 머니입니다.</p>
      </div>
    </footer>
  );
}
