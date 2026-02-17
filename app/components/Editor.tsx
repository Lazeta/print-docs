// components/Editor.tsx
import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";

type Props = {
  initialHtml?: string;
  onChange?: (html: string) => void;
};

export default function Editor({ initialHtml = "<p>Введите текст...</p>", onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Напишите текст или вставьте шаблон с {{name}}, {{date}}..." }),
    ],
    content: initialHtml,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  // sync initialHtml if it changes externally
  useEffect(() => {
    if (!editor) return;
    if (initialHtml !== editor.getHTML()) {
      editor.commands.setContent(initialHtml);
    }
  }, [initialHtml, editor]);

  return (
    <div className="editor-wrapper border rounded bg-white">
      <EditorContent editor={editor} className="prose max-w-none p-4" />
    </div>
  );
}
