"use client";

import { useState } from "react";

type CopyNoteButtonProps = {
  title: string;
  paragraphs: string[];
};

export function CopyNoteButton({ title, paragraphs }: CopyNoteButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyNote() {
    const text = [title, "", ...paragraphs].join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copyNote}
      className="mt-2 inline-flex cursor-pointer items-center gap-[7px] rounded-[10px] bg-ink px-[18px] py-[11px] text-sm font-bold text-white transition-[transform,opacity] duration-[120ms] ease-in-out hover:-translate-y-px active:opacity-80"
    >
      {copied ? "✓ コピーしました" : "📋 記事をコピーして note に貼り付け"}
    </button>
  );
}
