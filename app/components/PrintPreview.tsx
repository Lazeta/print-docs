import React from "react";

export default function PrintPreview({ html }: { html: string }) {
  return (
    <div className="preview-wrapper">
      <div className="page" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
