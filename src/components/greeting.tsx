"use client";

import { useEffect, useRef, useState } from "react";

import { loadUserName } from "@/lib/user-name-store";
import TypeWriter from "./typewriter";

const GREETING_PHASE_MS = 5 * 60 * 1000;
const TIPS_INTERVAL_MS = 5 * 60 * 1000;

const TIPS: string[] = [
  "git bisect を使うと二分探索でバグのコミットを特定できるよ。",
  "console.time() と console.timeEnd() でブラウザ上の処理時間を手軽に計測できる。",
  "CSS の :has() セレクタ、親要素を子要素の状態で選択できて便利だよ。",
  "TypeScript の satisfies 演算子、型推論を保ちながら型チェックができて最高。",
  "Vim の % キー、対応する括弧やタグにジャンプできるって知ってた？",
  "git stash -u で untracked ファイルも一緒にスタッシュできるよ。",
  "Array.at(-1) でネガティブインデックスが使えてスッキリ書ける。",
  "Chrome DevTools の Ctrl+Shift+P でコマンドパレットが開くよ。",
  "Object.groupBy() でオブジェクトのグループ化がワンライナーになった。",
  "SSH の ControlMaster を使うと接続を再利用して速くなるよ。",
  "なんでプログラマはダークモードが好きなの？光があるとバグが集まるから。",
  "フロントエンドエンジニアが海に行った。波（wave）が多すぎてクラッシュした。",
  "Linux の名前はリーナス・トーバルズの名前＋Unix から来ているよ。",
  "JavaScript の最初のバージョンは Brendan Eich が 10 日で作ったんだよ。",
  "Python の名前はモンティ・パイソンのコメディ番組から来ている。ヘビじゃない！",
  "最初のコンピュータバグは本物のバグ（ガ）だった。1947 年の話。",
  "なぜエンジニアはメガネをかけるの？ C# を見すぎるから。",
  "git の HEAD って何？今いるコミットへのポインタ。迷子になったらここを見よう。",
  "Tailwind CSS の arbitrary values、[16px] みたいに書けばなんでも指定できる。",
  "React の useId() フック、SSR でも一意な ID を生成してくれる便利なやつ。",
];

function getGreetingText(name: string): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return `Good Morning, ${name}!`;
  if (hour >= 12 && hour < 17) return `Good Afternoon, ${name}!`;
  if (hour >= 17 && hour < 21) return `Good Evening, ${name}!`;
  return `Good Night, ${name}!`;
}

function pickTip(excludeIndex: number | null): { text: string; index: number } {
  let index: number;
  do {
    index = Math.floor(Math.random() * TIPS.length);
  } while (TIPS.length > 1 && index === excludeIndex);
  return { text: TIPS[index], index };
}

export default function Greeting() {
  const [name, setName] = useState<string | null | undefined>(undefined);
  const [message, setMessage] = useState("");
  const sessionStartRef = useRef(Date.now());
  const tipIndexRef = useRef<number | null>(null);

  useEffect(() => {
    loadUserName().then((n) => setName(n ?? null));
  }, []);

  useEffect(() => {
    if (name === undefined) return;

    const displayName = (name ?? "").trim() || "you";
    const elapsed = Date.now() - sessionStartRef.current;
    const inGreetingPhase = elapsed < GREETING_PHASE_MS;

    if (inGreetingPhase) {
      setMessage(getGreetingText(displayName));
    } else {
      const { text, index } = pickTip(tipIndexRef.current);
      tipIndexRef.current = index;
      setMessage(text);
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTipsInterval = () => {
      intervalId = setInterval(() => {
        const { text, index } = pickTip(tipIndexRef.current);
        tipIndexRef.current = index;
        setMessage(text);
      }, TIPS_INTERVAL_MS);
    };

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    if (inGreetingPhase) {
      const remaining = GREETING_PHASE_MS - elapsed;
      timeoutId = setTimeout(() => {
        const { text, index } = pickTip(tipIndexRef.current);
        tipIndexRef.current = index;
        setMessage(text);
        startTipsInterval();
      }, remaining);
    } else {
      startTipsInterval();
    }

    return () => {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, [name]);

  if (!message) return null;

  return (
    <div className="pointer-events-none fixed top-0 right-0 left-0 z-20 flex justify-center pt-10 px-4">
      <p className="rounded-2xl px-6 py-3 text-center text-3xl font-medium text-gray-700 backdrop-blur-sm">
        <TypeWriter key={message} text={message} speedMs={35} />
      </p>
    </div>
  );
}
