import { Search, X } from 'lucide-react';
import { useId, useRef, useState, type CSSProperties } from 'react';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '../src/components/input-group.js';

export function GradientSearchExample() {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const gradient = useId();
  return (
    <InputGroup variant="gradient" className="h-10 w-64 max-w-full">
      <InputGroupAddon>
        <Search aria-hidden="true" style={{
          '--search-icon-paint': `url(#${gradient})`,
        } as CSSProperties}>
          <defs><linearGradient id={gradient}>
            <stop stopColor="var(--search-icon-gradient-start)" />
            <stop offset="1" stopColor="var(--search-icon-gradient-end)" />
          </linearGradient></defs>
        </Search>
      </InputGroupAddon>
      <InputGroupInput ref={input} type="search" aria-label="搜索资料" placeholder="搜索资料"
        className="[&::-webkit-search-cancel-button]:hidden" value={query} onChange={(event) => setQuery(event.target.value)} />
      {query && <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="清空搜索" size="icon-xs" onClick={() => { setQuery(''); input.current?.focus(); }}><X /></InputGroupButton>
      </InputGroupAddon>}
    </InputGroup>
  );
}
