import { SiteFooter } from "@/components/common/site-footer";

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <h1 className="text-3xl font-semibold">딥다이브</h1>
        <p>바다 화면을 준비하고 있습니다.</p>
      </main>
      <SiteFooter />
    </>
  );
}
