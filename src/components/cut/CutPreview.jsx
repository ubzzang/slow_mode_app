import html2canvas from "html2canvas";
import { useRef } from "react";

function CutPreview({ cutImages }) {
  const captureRef = useRef();

  const downloadCut = async () => {
    const element = captureRef.current;

    // 이미지 로딩 대기 (이미지 깨짐 방지)
    await Promise.all(
      Array.from(element.querySelectorAll("img")).map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete) resolve();
            else img.onload = resolve;
          })
      )
    );

    const canvas = await html2canvas(element);
    const dataURL = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "slow-cut.png";
    link.click();
  };

  return (
    <>
      {/* 캡쳐 영역 */}
      <div ref={captureRef} className="fourcut-area">
        <div>
          <span className="category-tag body">Body</span>
          <img src={cutImages.body} alt="body" />
        </div>
        <img src={cutImages.food} alt="" />
        <img src={cutImages.mind} alt="" />
        <img src={cutImages.life} alt="" />
      </div>

      {/* 다운로드 버튼 */}
      <button className="cutBtn" onClick={downloadCut}>
        슬로우 네컷
      </button>
    </>
  );
}

export default CutPreview;
