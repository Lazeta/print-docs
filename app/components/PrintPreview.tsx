// components/PrintPreview.tsx
import React, { useMemo } from "react";
import DOMPurify from "dompurify";

type Props = {
  html: string;
  fontSize: number;
  fontFamily: string;
  pagePaddingMm: number;
};

export default function PrintPreview({
  html,
  fontSize,
  fontFamily,
  pagePaddingMm,
}: Props) {
  // sanitize HTML
  const safeHtml = useMemo(
    () => DOMPurify.sanitize(html, { ADD_ATTR: ["target"] }),
    [html],
  );

  // inline style for page padding and font
  const pageStyle: React.CSSProperties = {
    padding: `${pagePaddingMm}mm`,
    fontSize: `${fontSize}px`,
    fontFamily,
  };

  return (
    <div className="preview-area p-4 bg-gray-100">
      <div
        className="page"
        style={pageStyle}
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    </div>
  );
}
