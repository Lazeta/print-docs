// pages/index.tsx
import React, { useState, useRef } from "react";
// import dynamic from "next/dynamic";
import Editor from "../components/Editor";
import Toolbar from "../components/Toolbar";
import PrintPreview from "../components/PrintPreview";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const IndexPage: React.FC = () => {
  const [html, setHtml] = useState<string>("<h1>Заявление</h1><p>Текст...</p>");
  const [fontSize, setFontSize] = useState<number>(14);
  const [fontFamily, setFontFamily] = useState<string>(
    "Inter, Arial, sans-serif",
  );
  const [pagePaddingMm, setPagePaddingMm] = useState<number>(20);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    // растровый экспорт: html2canvas -> jsPDF
    const el = document.querySelector(".page") as HTMLElement | null;
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      unit: "mm",
      format: "a4",
    });
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = 210;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("document.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toolbar
        editor={null} // если нужно, можно передать editor через ref; в этом примере Editor управляет форматированием сам
        fontSize={fontSize}
        setFontSize={setFontSize}
        pagePaddingMm={pagePaddingMm}
        setPagePaddingMm={setPagePaddingMm}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        onPrint={handlePrint}
        onDownloadPdf={handleDownloadPdf}
      />

      <main className="container mx-auto p-4 grid grid-cols-2 gap-6">
        <section>
          <h2 className="text-lg font-semibold mb-2">Редактор</h2>
          <Editor initialHtml={html} onChange={setHtml} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Превью (A4)</h2>
          <div ref={previewRef}>
            <PrintPreview
              html={html}
              fontSize={fontSize}
              fontFamily={fontFamily}
              pagePaddingMm={pagePaddingMm}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default IndexPage;
