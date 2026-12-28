import { Suspense } from "react";
import App from "@/components/App";

export const metadata = {
  title: "홀덤 연구소",
  description: "PokerBench 솔버 스팟 훈련, 핸드랩 복기, 라이브 HUD, 9맥스 라운지를 한곳에서 즐기는 홀덤 연구소."
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <App />
    </Suspense>
  );
}
