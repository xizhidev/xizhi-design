"use client";

import { Fragment, type FC, type ReactNode } from "react";
import { Badge } from "../components/badge.js";

// assistant-ui Elements, MIT. See adjacent LICENSE.
// https://github.com/assistant-ui/assistant-ui/blob/303ecb863cc7f10209c13d3763d498c1a76a3f61/packages/ui/src/components/react/assistant-ui/elements/directive-text.tsx

type IconComponent = FC<{ className?: string }>;

export type DirectiveTextSegment =
  | { readonly kind: "text"; readonly text: string }
  | {
      readonly kind: "mention";
      readonly type: string;
      readonly label: string;
      readonly id: string;
    };

export type DirectiveTextFormatter = {
  /** Parse text into alternating text and directive segments. */
  parse(text: string): readonly DirectiveTextSegment[];
};

export type DirectiveTextItem = Extract<DirectiveTextSegment, { kind: "mention" }>;

export type DirectiveTextProps = {
  text: string;
  renderPopover?: (directive: DirectiveTextItem) => ReactNode;
};

export type CreateDirectiveTextOptions = {
  /** Maps a directive `type` to an icon component. */
  iconMap?: Record<string, IconComponent>;
  /** Icon rendered when `iconMap` has no entry for the segment type. */
  fallbackIcon?: IconComponent;
  prefixMap?: Record<string, string>;
  renderDirective?: (directive: DirectiveTextItem, props: DirectiveTextProps) => ReactNode;
};

/** Creates a text component that parses directive syntax and renders inline chips. */
export function createDirectiveText(
  formatter: DirectiveTextFormatter,
  options?: CreateDirectiveTextOptions,
): FC<DirectiveTextProps> {
  const iconMap = options?.iconMap;
  const fallbackIcon = options?.fallbackIcon;

  const Component: FC<DirectiveTextProps> = (props) => {
    const { text } = props;
    const segments = formatter.parse(text);

    if (segments.length === 1 && segments[0]!.kind === "text") {
      return <>{text}</>;
    }

    return (
      <>
        {segments.map((seg, i) => {
          if (seg.kind === "text") {
            return (
              <span key={i} className="whitespace-pre-wrap">
                {seg.text}
              </span>
            );
          }

          if (options?.renderDirective) {
            return <Fragment key={i}>{options.renderDirective(seg, props)}</Fragment>;
          }

          const prefix = options?.prefixMap?.[seg.type];
          const Icon = prefix ? undefined : iconMap?.[seg.type] ?? fallbackIcon;
          const label = prefix && !seg.label.startsWith(prefix) ? prefix + seg.label : seg.label;
          return (
            <Badge
              key={i}
              data-slot="directive-text-chip"
              data-directive-type={seg.type}
              data-directive-id={seg.id}
              aria-label={label}
              className="aui-directive-chip items-baseline px-1.5 py-0.5 text-[13px] leading-none [&_svg]:self-center"
            >
              {Icon && <Icon className="size-3" />}
              {label}
            </Badge>
          );
        })}
      </>
    );
  };
  Component.displayName = "DirectiveText";
  return Component;
}
