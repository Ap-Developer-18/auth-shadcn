"use client";

import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { HeadingNode } from "@lexical/rich-text";
import { CodeHighlightNode, CodeNode } from "@lexical/code";

import { Card, CardContent } from "@/components/ui/card";
import CustomOnChangePlugin from "../plugins/CustomOnChangePlugin";
import { ToolbarPlugin } from "@/plugins";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name: string;
};

const theme = {
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    strikethrough: "line-through",
    underlineStrikethrough: "underline line-through",
    code: "bg-gray-100 border border-gray-300 text-black px-1 py-0.5 rounded-sm font-mono text-sm",
  },
};

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Enter text...",
  name,
}: Props) {
  const initialConfig = {
    namespace: name,
    theme,
    onError: (error: Error) => console.error(error),
    nodes: [HeadingNode, CodeHighlightNode, CodeNode],
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <Card className="w-full border rounded-lg shadow-sm">
        <CardContent className="p-2 space-y-2">
          {/* Toolbar */}
          <ToolbarPlugin />

          {/* Editor */}
          <div className="relative">
            <RichTextPlugin
              contentEditable={
                <ContentEditable className="min-h-[120px] w-full text-sm p-2 border border-gray-300 rounded-md outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400" />
              }
              placeholder={
                <div className="absolute top-2 left-3 text-gray-400 text-sm pointer-events-none">
                  {placeholder}
                </div>
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
          </div>

          {/* Plugins */}
          <AutoFocusPlugin />
          <HistoryPlugin />
          <CustomOnChangePlugin value={value} onChange={onChange} />
        </CardContent>
      </Card>
    </LexicalComposer>
  );
}
