/** 출처 표기와 방문 안내. 숨기거나 흐리게 만들지 않는다. */
export function SiteFooter() {
  return (
    <footer className="px-6 py-4 text-sm">
      <p>
        생물 정보 출처:{" "}
        <a className="underline" href="https://www.fishbase.org">
          FishBase
        </a>{" "}
        (CC BY-NC) · 비상업 프로젝트
      </p>
      <p>전시 생물은 바뀔 수 있으니 방문 전 확인하세요.</p>
    </footer>
  );
}
