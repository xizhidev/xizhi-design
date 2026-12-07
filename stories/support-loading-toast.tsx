import { X } from 'lucide-react';
import { toast } from '../src/index.js';

export function showDismissibleLoadingToast(message: string, id: string, toasterId?: string) {
  return toast.loading(message, {
    id,
    toasterId,
    cancel: (
      <button type="button" data-close-button aria-label="关闭提示" onClick={() => toast.dismiss(id)}>
        <X size={12} aria-hidden="true" />
      </button>
    ),
  });
}
