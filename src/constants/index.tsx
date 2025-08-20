import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Superscript,
  Subscript,
  Highlighter,
  Code,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Undo2,
  Redo2,
} from "lucide-react";

export enum RichTextAction {
  Bold = "bold",
  Italics = "italics",
  Underline = "underline",
  Strikethrough = "strikethrough",
  Superscript = "superscript",
  Subscript = "subscript",
  Highlight = "highlight",
  Code = "code",
  LeftAlign = "leftAlign",
  CenterAlign = "centerAlign",
  RightAlign = "rightAlign",
  JustifyAlign = "justifyAlign",
  Divider = "divider",
  Undo = "undo",
  Redo = "redo",
}

export const RICH_TEXT_OPTIONS = [
  { id: RichTextAction.Bold, icon: <Bold size={18} />, label: "Bold" },
  { id: RichTextAction.Italics, icon: <Italic size={18} />, label: "Italics" },
  {
    id: RichTextAction.Underline,
    icon: <Underline size={18} />,
    label: "Underline",
  },
  { id: RichTextAction.Divider },
  {
    id: RichTextAction.Highlight,
    icon: <Highlighter size={18} />,
    label: "Highlight",
  },
  {
    id: RichTextAction.Strikethrough,
    icon: <Strikethrough size={18} />,
    label: "Strikethrough",
  },
  {
    id: RichTextAction.Superscript,
    icon: <Superscript size={18} />,
    label: "Superscript",
  },
  {
    id: RichTextAction.Subscript,
    icon: <Subscript size={18} />,
    label: "Subscript",
  },
  {
    id: RichTextAction.Code,
    icon: <Code size={18} />,
    label: "Code",
  },
  { id: RichTextAction.Divider },
  {
    id: RichTextAction.LeftAlign,
    icon: <AlignLeft size={18} />,
    label: "Align Left",
  },
  {
    id: RichTextAction.CenterAlign,
    icon: <AlignCenter size={18} />,
    label: "Align Center",
  },
  {
    id: RichTextAction.RightAlign,
    icon: <AlignRight size={18} />,
    label: "Align Right",
  },
  {
    id: RichTextAction.JustifyAlign,
    icon: <AlignJustify size={18} />,
    label: "Align Justify",
  },
  { id: RichTextAction.Divider },
  {
    id: RichTextAction.Undo,
    icon: <Undo2 size={18} />,
    label: "Undo",
  },
  {
    id: RichTextAction.Redo,
    icon: <Redo2 size={18} />,
    label: "Redo",
  },
];

export const LOW_PRIORIRTY = 1;
export const HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
