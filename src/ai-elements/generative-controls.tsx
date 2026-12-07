'use client';

import { defaultGenerativeUILibrary } from '@assistant-ui/generative-ui/react';
import { Children, isValidElement, useRef, type ComponentProps, type ReactElement, type ReactNode } from 'react';

import { Button } from '../components/button.js';
import { Card, CardFooter, CardTitle } from '../components/card.js';
import { Input } from '../components/input.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select.js';
import { Textarea } from '../components/textarea.js';

// Reuse the upstream renderers for A2UI bindings, validation, and action dispatch.
const { Card: card, Button: button, Input: input, Select: select } = defaultGenerativeUILibrary;
const renderInput = input.render;
const renderButton = button.render;
const renderSelect = select.render;

const buttonStyles = {
  primary: 'default',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  danger: 'destructive',
} as const;

type ButtonProps = ComponentProps<'button'> & {
  'data-aui'?: string;
  'data-aui-style'?: keyof typeof buttonStyles;
  'data-aui-block'?: boolean;
};

function mapButton(node: ReactNode) {
  if (!isValidElement<ButtonProps>(node) || node.type !== 'button') return node;
  const kind = node.props['data-aui'];
  const style = node.props['data-aui-style'];
  return (
    <Button
      {...node.props}
      variant={kind === 'card-cancel' ? 'outline' : buttonStyles[style ?? 'primary']}
      className={node.props['data-aui-block'] ? 'w-full' : undefined}
    />
  );
}

type CardRootProps = ComponentProps<'section'> & {
  onSubmit?: ComponentProps<'form'>['onSubmit'];
};

type SelectProps = Pick<ComponentProps<'select'>, 'name' | 'required' | 'aria-label' | 'children'> & {
  value?: string;
  defaultValue?: string;
  'data-aui-action'?: string;
  onChange?: (event: { currentTarget: HTMLInputElement }) => void;
};

function GenerativeSelect({ name, required, value, defaultValue, children, onChange, ...props }: SelectProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const options = Children.toArray(children).filter(
    (child): child is ReactElement<ComponentProps<'option'>> =>
      isValidElement<ComponentProps<'option'>>(child) && child.type === 'option',
  );
  const emptyOption = options.find(({ props }) => props.value === '' && props.disabled);
  const firstEnabled = options.find(({ props }) => !props.disabled);
  const items = options.map(({ props }) => ({ value: String(props.value), label: String(props.children ?? '') }));
  const fallback = emptyOption ? null : String(firstEnabled?.props.value ?? '');
  const resolveValue = (candidate?: string) =>
    candidate === '' && emptyOption
      ? null
      : items.some((item) => item.value === candidate) ? candidate : fallback;

  return (
    <Select
      name={name}
      required={required}
      items={items}
      inputRef={inputRef}
      {...(value === undefined ? { defaultValue: resolveValue(defaultValue) } : { value: resolveValue(value) })}
      onValueChange={(nextValue) => {
        const control = inputRef.current;
        if (control) {
          // Field references are resolved from live form controls during dispatch.
          control.value = nextValue ?? '';
          onChange?.({ currentTarget: control });
        }
      }}
    >
      <SelectTrigger {...props} data-aui="select" className="w-full">
        <SelectValue placeholder={emptyOption?.props.children} />
      </SelectTrigger>
      <SelectContent className="min-w-(--anchor-width)">
        {options.map(({ key, props }) => (
          <SelectItem key={key} value={String(props.value)} disabled={props.disabled}>{props.children}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export const generativeControlVocabulary = {
  Card: {
    ...card,
    render: (props: Parameters<typeof card.render>[0]) => {
      const node = card.render(props);
      if (!isValidElement<CardRootProps>(node)) return node;
      const { onSubmit, children, ...cardProps } = node.props;
      const [header, content, footer] = children as ReactNode[];
      const surface = (
        <Card {...cardProps} className="min-w-0">
          {isValidElement<ComponentProps<'h3'>>(header) && <CardTitle {...header.props} />}
          {content}
          {isValidElement<ComponentProps<'footer'>>(footer) && (
            <CardFooter {...footer.props} className="flex-wrap border-t-0 pt-0">
              {Children.map(footer.props.children, mapButton)}
            </CardFooter>
          )}
        </Card>
      );
      return node.type === 'form' ? <form data-aui="form" onSubmit={onSubmit}>{surface}</form> : surface;
    },
  },
  Button: {
    ...button,
    render: function RenderButton(props: Parameters<typeof renderButton>[0]) {
      return mapButton(renderButton(props));
    },
  },
  Input: {
    ...input,
    render: function RenderInput(props: Parameters<typeof renderInput>[0]) {
      const node = renderInput(props);
      if (isValidElement<ComponentProps<'textarea'>>(node) && node.type === 'textarea') {
        return <Textarea key={node.key} {...node.props} />;
      }
      if (isValidElement<ComponentProps<'input'>>(node) && node.type === 'input') {
        return <Input key={node.key} {...node.props} />;
      }
      return node;
    },
  },
  Select: {
    ...select,
    render: function RenderSelect(props: Parameters<typeof renderSelect>[0]) {
      const node = renderSelect(props);
      return isValidElement<SelectProps>(node) ? <GenerativeSelect key={node.key} {...node.props} /> : node;
    },
  },
};
