import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-paper px-8 text-center text-indigo">
      <h1 className="font-letter text-[30px] font-medium tracking-tight">없는 페이지예요</h1>
      <p className="text-[16px] text-indigo-soft">주소를 다시 확인해 주세요.</p>
      <Button asChild size="lg">
        <Link href="/">첫 화면으로</Link>
      </Button>
    </main>
  );
}
