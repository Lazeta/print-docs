// components/Toolbar.tsx
import { Editor } from "@tiptap/react";

type Props = {
  editor: Editor | null;
  fontSize: number;
  setFontSize: (v: number) => void;
  pagePaddingMm: number;
  setPagePaddingMm: (v: number) => void;
  fontFamily: string;
  setFontFamily: (f: string) => void;
  onPrint: () => void;
  onDownloadPdf?: () => void;
};

export default function Toolbar({
  editor,
  fontSize,
  setFontSize,
  pagePaddingMm,
  setPagePaddingMm,
  fontFamily,
  setFontFamily,
  onPrint,
  onDownloadPdf,
}: Props) {
  return (
    <div className="toolbar flex gap-2 items-center p-2 bg-gray-50 border-b no-print">
      <div className="format-buttons flex gap-1">
        <button
          className="btn"
          onClick={() => editor?.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <b>B</b>
        </button>
        <button
          className="btn"
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <i>I</i>
        </button>
        <button
          className="btn"
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          title="Bulleted list"
        >
          • List
        </button>
        <button
          className="btn"
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          title="Numbered list"
        >
          1. List
        </button>
      </div>

      <div className="controls flex gap-3 items-center ml-4">
        <label className="text-sm">Шрифт</label>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="Inter, Arial, sans-serif">Inter</option>
          <option value="Times New Roman, serif">Times New Roman</option>
          <option value="Georgia, serif">Georgia</option>
        </select>

        <label className="text-sm">Размер</label>
        <input
          type="range"
          min={10}
          max={20}
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
        />
        <span className="w-8 text-right">{fontSize}px</span>

        <label className="text-sm">Поля (мм)</label>
        <input
          type="number"
          min={5}
          max={40}
          value={pagePaddingMm}
          onChange={(e) => setPagePaddingMm(Number(e.target.value))}
          className="w-16 border rounded px-2 py-1"
        />
      </div>

      <div className="ml-auto flex gap-2">
        <button className="btn-primary" onClick={onPrint}>
          Печать
        </button>
        {onDownloadPdf && (
          <button className="btn-secondary" onClick={onDownloadPdf}>
            Скачать PDF
          </button>
        )}
      </div>
    </div>
  );
}
