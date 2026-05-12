import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-6xl mb-4">🤠</div>
      <h1 className="text-2xl font-bold text-parchment mb-2">
        页面走丢了，牛仔
      </h1>
      <p className="text-dust/60 mb-6 max-w-md">
        看起来你迷路了。这片荒野很大，但这个页面不存在。
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-parchment hover:bg-crimson-light transition-colors"
      >
        回到营地
      </Link>
    </div>
  );
}
