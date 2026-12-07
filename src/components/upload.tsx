import { FolderUp } from 'lucide-react';
import { useId, useRef, useState, type ReactNode } from 'react';

import { Button } from './button.js';
import { cn } from '../lib/cn.js';

export interface UploadProps {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  files?: readonly File[];
  onFilesChange: (files: File[]) => void;
  label?: string;
  description?: ReactNode;
  className?: string;
}

function matchesAccept(file: File, accept: string) {
  const types = accept.toLowerCase().split(',').map((type) => type.trim()).filter(Boolean);
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  return types.length === 0 || types.some((type) => {
    if (type.startsWith('.')) return name.endsWith(type);
    if (type.endsWith('/*')) return mime.startsWith(type.slice(0, -1));
    return mime === type;
  });
}

export function Upload({
  accept = '',
  multiple = false,
  disabled = false,
  files = [],
  onFilesChange,
  label = '选择文件',
  description = '拖入文件，或点击选择',
  className,
}: UploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const descriptionId = useId();
  const errorId = useId();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  function selectFiles(selection: FileList | null) {
    if (disabled || !selection?.length) return;
    const selected = Array.from(selection);
    if (!multiple && selected.length > 1) {
      setError('每次只能选择一个文件。');
      return;
    }
    if (selected.some((file) => !matchesAccept(file, accept))) {
      setError('文件格式不受支持。');
      return;
    }
    setError('');
    onFilesChange(selected);
  }

  return (
    <div data-slot="upload" onDragOver={(event) => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
      if (!disabled) setDragging(true);
    }} onDragLeave={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
    }} onDrop={(event) => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      setDragging(false);
      selectFiles(event.dataTransfer.files);
    }}>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept || undefined}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          selectFiles(event.currentTarget.files);
          event.currentTarget.value = '';
        }}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={label}
        aria-describedby={error ? `${descriptionId} ${errorId}` : descriptionId}
        data-slot="upload-dropzone"
        data-dragging={dragging && !disabled || undefined}
        className={cn(
          'flex min-h-32 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-md border border-border bg-background p-4 text-center text-sm text-muted-foreground outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[dragging=true]:border-ring data-[dragging=true]:bg-muted',
          className,
        )}
        onClick={() => input.current?.click()}
      >
        <FolderUp className="size-8" aria-hidden="true" />
        <span id={descriptionId}>{description}</span>
      </button>
      {error && <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
      {files.length > 0 && (
        <ul aria-label="已选文件" className="mt-2 grid gap-1">
          {files.map((file, index) => (
            <li key={index} className="flex items-center justify-between gap-2 text-sm">
              <span className="min-w-0 break-all">{file.name}</span>
              <Button
                type="button"
                size="xs"
                variant="ghost"
                disabled={disabled}
                aria-label={`移除 ${file.name}`}
                onClick={() => {
                  setError('');
                  onFilesChange(files.filter((_, fileIndex) => fileIndex !== index));
                }}
              >
                移除
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
