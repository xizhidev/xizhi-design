"use client";

import type { ComponentProps } from "react";
import { FileTextIcon, PaperclipIcon } from "lucide-react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "../components/attachment.js";
import { cn } from "../lib/cn.js";
import { safeBackgroundImage } from "./safe-background-image.js";

// assistant-ui Elements, MIT. See adjacent LICENSE.
// https://github.com/assistant-ui/assistant-ui/blob/303ecb863cc7f10209c13d3763d498c1a76a3f61/packages/ui/src/components/react/assistant-ui/elements/message-attachment.tsx
export interface MessageAttachmentItem {
  id: string;
  name: string;
  size: string;
  kind: "image" | "document" | "file";
  pages?: number;
  swatch?: string;
}

export function MessageAttachments({
  attachments,
  onOpen,
  imageOrigins,
  className,
  ...props
}: Omit<
  ComponentProps<"div">,
  "children" | "attachments" | "onOpen" | "imageOrigins"
> & {
  attachments: readonly MessageAttachmentItem[];
  onOpen?: (id: string) => void;
  /** Origins a `swatch` may load remote `url(...)` images from. Same-page paths, `data:image/` and `blob:` URLs always load. */
  imageOrigins?: readonly string[] | undefined;
}) {
  return (
    <div
      data-slot="message-attachments"
      className={cn("flex w-full max-w-sm flex-col gap-1.5", className)}
      {...props}
    >
      {attachments.map((item) => (
        <Attachment key={item.id} className="w-full flex-nowrap">
          <AttachmentMedia data-slot="attachment-icon">
            {item.kind === "image" ? (
              <span aria-hidden="true" className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: safeBackgroundImage(item.swatch, imageOrigins) }} />
            ) : item.kind === "document" ? <FileTextIcon aria-hidden="true" /> : <PaperclipIcon aria-hidden="true" />}
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle data-slot="attachment-name">{item.name}</AttachmentTitle>
            <AttachmentDescription data-slot="attachment-details">
              {item.size}{item.pages !== undefined && ` · ${item.pages} 页`}
            </AttachmentDescription>
          </AttachmentContent>
          {onOpen && (
            <button type="button" aria-label={item.name} title={item.name} onClick={() => onOpen(item.id)}
              className="absolute inset-0 rounded-xl hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-ring" />
          )}
        </Attachment>
      ))}
    </div>
  );
}
