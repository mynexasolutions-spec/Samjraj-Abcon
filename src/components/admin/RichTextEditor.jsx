"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";

const TOOL_BUTTON =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40";

const isSafeLink = (url) => /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(url);

export default function RichTextEditor({ value = "", onChange, disabled = false, placeholder = "Write your article content here…" }) {
  const editorRef = useRef(null);
  const [mode, setMode] = useState("visual");
  const plainLength = value.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim().length;

  useEffect(() => {
    if (mode !== "visual" || !editorRef.current) return;
    if (document.activeElement !== editorRef.current) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value, mode]);

  function emit() {
    if (!editorRef.current) return;
    onChange?.(editorRef.current.innerHTML || "");
  }

  function run(command, argument = null) {
    if (disabled || mode !== "visual") return;
    editorRef.current?.focus();
    try {
      document.execCommand(command, false, argument);
    } catch {}
    emit();
  }

  function addLink() {
    if (disabled) return;
    const url = window.prompt("Link URL (https://…, /path, mailto: or tel:)");
    if (!url) return;
    const trimmed = url.trim();
    if (!isSafeLink(trimmed)) {
      window.alert("Please enter a valid link starting with https://, /, mailto:, tel: or #.");
      return;
    }
    run("createLink", trimmed);
  }

  function addImage() {
    if (disabled) return;
    const url = window.prompt("Image URL (https://… or /path)");
    if (!url) return;
    const trimmed = url.trim();
    if (!/^(https?:\/\/|\/)/i.test(trimmed) || trimmed.startsWith("//")) {
      window.alert("Please enter a valid image URL starting with https:// or /.");
      return;
    }
    run("insertImage", trimmed);
  }

  function switchMode(nextMode) {
    if (nextMode === mode) return;
    if (mode === "visual") emit();
    setMode(nextMode);
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-white ${disabled ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2.5 py-2">
        {mode === "visual" ? (
          <>
            <button type="button" title="Undo" aria-label="Undo" className={TOOL_BUTTON} onClick={() => run("undo")} disabled={disabled}>
              <Undo2 className="h-4 w-4" />
            </button>
            <button type="button" title="Redo" aria-label="Redo" className={TOOL_BUTTON} onClick={() => run("redo")} disabled={disabled}>
              <Redo2 className="h-4 w-4" />
            </button>
            <span className="mx-1 h-5 w-px bg-slate-200" />
            <button type="button" title="Heading 2" aria-label="Heading 2" className={TOOL_BUTTON} onClick={() => run("formatBlock", "h2")} disabled={disabled}>
              <Heading2 className="h-4 w-4" />
            </button>
            <button type="button" title="Heading 3" aria-label="Heading 3" className={TOOL_BUTTON} onClick={() => run("formatBlock", "h3")} disabled={disabled}>
              <Heading3 className="h-4 w-4" />
            </button>
            <button type="button" title="Paragraph" aria-label="Paragraph" className={TOOL_BUTTON} onClick={() => run("formatBlock", "p")} disabled={disabled}>
              <Pilcrow className="h-4 w-4" />
            </button>
            <button type="button" title="Quote" aria-label="Quote" className={TOOL_BUTTON} onClick={() => run("formatBlock", "blockquote")} disabled={disabled}>
              <Quote className="h-4 w-4" />
            </button>
            <span className="mx-1 h-5 w-px bg-slate-200" />
            <button type="button" title="Bold" aria-label="Bold" className={TOOL_BUTTON} onClick={() => run("bold")} disabled={disabled}>
              <Bold className="h-4 w-4" />
            </button>
            <button type="button" title="Italic" aria-label="Italic" className={TOOL_BUTTON} onClick={() => run("italic")} disabled={disabled}>
              <Italic className="h-4 w-4" />
            </button>
            <button type="button" title="Underline" aria-label="Underline" className={TOOL_BUTTON} onClick={() => run("underline")} disabled={disabled}>
              <Underline className="h-4 w-4" />
            </button>
            <span className="mx-1 h-5 w-px bg-slate-200" />
            <button type="button" title="Bulleted list" aria-label="Bulleted list" className={TOOL_BUTTON} onClick={() => run("insertUnorderedList")} disabled={disabled}>
              <List className="h-4 w-4" />
            </button>
            <button type="button" title="Numbered list" aria-label="Numbered list" className={TOOL_BUTTON} onClick={() => run("insertOrderedList")} disabled={disabled}>
              <ListOrdered className="h-4 w-4" />
            </button>
            <span className="mx-1 h-5 w-px bg-slate-200" />
            <button type="button" title="Add link" aria-label="Add link" className={TOOL_BUTTON} onClick={addLink} disabled={disabled}>
              <LinkIcon className="h-4 w-4" />
            </button>
            <button type="button" title="Remove link" aria-label="Remove link" className={TOOL_BUTTON} onClick={() => run("unlink")} disabled={disabled}>
              <Unlink className="h-4 w-4" />
            </button>
            <button type="button" title="Insert image" aria-label="Insert image" className={TOOL_BUTTON} onClick={addImage} disabled={disabled}>
              <ImagePlus className="h-4 w-4" />
            </button>
            <button type="button" title="Divider line" aria-label="Divider line" className={TOOL_BUTTON} onClick={() => run("insertHorizontalRule")} disabled={disabled}>
              <Minus className="h-4 w-4" />
            </button>
            <span className="mx-1 h-5 w-px bg-slate-200" />
            <button
              type="button"
              title="Edit HTML source"
              onClick={() => switchMode("html")}
              disabled={disabled}
              className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11.5px] font-extrabold text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <Code className="h-4 w-4" />
              HTML
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => switchMode("visual")}
            disabled={disabled}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-700 px-3 text-[11.5px] font-extrabold text-white transition hover:bg-blue-800"
          >
            <Pilcrow className="h-4 w-4" />
            Back to visual editor
          </button>
        )}
      </div>

      {mode === "visual" ? (
        <div className="relative">
          {plainLength === 0 && (
            <p className="pointer-events-none absolute left-4 top-3 text-[13px] font-semibold text-slate-400">{placeholder}</p>
          )}
          <div
            ref={editorRef}
            contentEditable={!disabled}
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label="Article content"
            onInput={emit}
            onBlur={emit}
            className="blog-content min-h-[320px] max-h-[52vh] overflow-y-auto px-4 py-3 text-[14px] outline-none [&_h2]:!text-[22px] [&_h3]:!text-[18px] [&_p]:!text-[14px] [&_li]:!text-[14px]"
          />
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          rows={16}
          spellCheck={false}
          aria-label="HTML source"
          className="block min-h-[320px] max-h-[52vh] w-full resize-y bg-slate-950 p-4 font-mono text-[12.5px] leading-6 text-slate-100 outline-none"
        />
      )}

      <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] font-bold text-slate-500">
        <span>Use the toolbar to format content. HTML is sanitised on save.</span>
        <span className="shrink-0 tabular-nums">{plainLength.toLocaleString("en-IN")} characters</span>
      </div>
    </div>
  );
}
