'use client';

import type { Block, BlockNoteEditor, PartialBlock } from '@blocknote/core';
import { SideMenuExtension } from '@blocknote/core/extensions';
import { zh } from '@blocknote/core/locales';
import {
  AddBlockButton, DragHandleMenu, SideMenuController, useComponentsContext,
  useCreateBlockNote, useExtension, useExtensionState, usePortalElement,
} from '@blocknote/react';
import { BlockNoteView } from '@blocknote/shadcn';
import { ChevronDown, CirclePlus, Ellipsis, GripVertical, Maximize, Menu, Minimize, Minus, Plus, Redo2, Search, Undo2 } from 'lucide-react';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';
import { Input } from './input.js';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './dropdown-menu.js';

const blockNoteDictionary = {
  ...zh,
  file_panel: {
    ...zh.file_panel,
    embed: {
      ...zh.file_panel.embed,
      url_placeholder: '粘贴媒体或文件链接',
    },
  },
};

export interface BlockNoteMenuItem {
  id: string;
  label: ReactNode;
  disabled?: boolean;
  onSelect: (blocks: Block[], editor: BlockNoteEditor) => void;
}

export interface BlockNoteProps {
  /** 初始化时读取的文档块。切换文档时使用不同的 React key。 */
  initialContent?: PartialBlock[];
  /** 编辑时返回完整的文档块。 */
  onChange?: (blocks: Block[]) => void;
  /** 返回上传后的文件地址。 */
  uploadFile?: (file: File, blockId?: string) => Promise<string>;
  /** 附加在「菜单」中，操作接收当前文档块。 */
  menuItems?: readonly BlockNoteMenuItem[];
  readOnly?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

function addSearchHighlights(document: Document, name: string, ranges: Range[], priority = 0) {
  const window = document.defaultView;
  const registry = window?.CSS.highlights;
  if (!registry || !window.Highlight) return;
  const highlight = registry.get(name) ?? new window.Highlight();
  highlight.priority = priority;
  for (const range of ranges) highlight.add(range);
  registry.set(name, highlight);
  return () => {
    for (const range of ranges) highlight.delete(range);
    if (!highlight.size) registry.delete(name);
  };
}

function getOutline(blocks: Block[]): { id: string; title: string; level: number }[] {
  return blocks.flatMap((block) => {
    const children = getOutline(block.children);
    if (block.type !== 'heading') return children;
    const title = block.content.map((item) =>
      item.type === 'text' ? item.text : item.content.map((text) => text.text).join('')).join('').trim();
    return title ? [{ id: block.id, title, level: block.props.level }, ...children] : children;
  });
}

function BlockNoteSideMenu() {
  const components = useComponentsContext()!;
  const portalElement = usePortalElement();
  const sideMenu = useExtension(SideMenuExtension);
  const block = useExtensionState(SideMenuExtension, { selector: (state) => state?.block });
  if (!block) return null;

  const { Button: SideButton } = components.SideMenu;
  const { Root, Trigger } = components.Generic.Menu;

  return (
    <div className="bn-side-menu" data-heading-level={block.type === 'heading' ? block.props.level : undefined}>
      <AddBlockButton />
      <SideButton className="yd-blocknote-drag-handle" label="拖动块" draggable
        onDragStart={(event) => sideMenu.blockDragStart(event, block)}
        onDragEnd={() => sideMenu.blockDragEnd()}
        icon={<GripVertical size={20} aria-hidden="true" />} />
      <Root position="left" portalElement={portalElement} onOpenChange={(open) => {
        if (open) sideMenu.freezeMenu();
        else sideMenu.unfreezeMenu();
      }}>
        <Trigger>
          <SideButton label="块操作" icon={<Ellipsis size={18} aria-hidden="true" />} />
        </Trigger>
        <DragHandleMenu />
      </Root>
    </div>
  );
}

export function BlockNote({ initialContent, onChange, uploadFile, menuItems, readOnly = false, theme, className }: BlockNoteProps) {
  const editor = useCreateBlockNote({ initialContent, dictionary: blockNoteDictionary, uploadFile });
  const outlineId = useId();
  const searchId = useId();
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [floatingPortal, setFloatingPortal] = useState<HTMLDivElement | null>(null);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [blocks, setBlocks] = useState(() => editor.document);
  const [textLength, setTextLength] = useState(() => Array.from(editor.prosemirrorState.doc.textContent).length);
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState<Range[]>([]);
  const [matchIndex, setMatchIndex] = useState(0);
  const [paragraphStyle, setParagraphStyle] = useState('正文');
  const [fullscreen, setFullscreen] = useState(false);
  const [fillViewport, setFillViewport] = useState(false);
  const isFullscreen = fullscreen || fillViewport;
  const [dark, setDark] = useState(false);
  const outline = outlineOpen ? getOutline(blocks) : [];

  useEffect(() => {
    if (theme) return;
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains('dark'));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [theme]);

  useEffect(() => {
    const updateParagraphStyle = () => {
      const { block } = editor.getTextCursorPosition();
      setParagraphStyle(block.type === 'heading' ? `标题 ${block.props.level}` : '正文');
    };
    updateParagraphStyle();
    const unsubscribeSelection = editor.onSelectionChange(updateParagraphStyle);
    const unsubscribeChange = editor.onChange(updateParagraphStyle);
    return () => {
      unsubscribeSelection();
      unsubscribeChange();
    };
  }, [editor]);

  useEffect(() => {
    const keyword = query.trim();
    const viewport = view.current;
    const ranges: Range[] = [];
    if (searchOpen && keyword && viewport) {
      const pattern = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu');
      const editorView = editor.prosemirrorView;
      editorView.state.doc.descendants((node, position) => {
        if (!node.isTextblock) return;
        // Preserve document offsets around inline atoms and hard breaks.
        const text = node.textBetween(0, node.content.size, '', (leaf) => '\0'.repeat(leaf.nodeSize));
        for (const match of text.matchAll(pattern)) {
          const from = position + 1 + match.index;
          const start = editorView.domAtPos(from, 1);
          const end = editorView.domAtPos(from + match[0].length, -1);
          const range = viewport.ownerDocument.createRange();
          range.setStart(start.node, start.offset);
          range.setEnd(end.node, end.offset);
          ranges.push(range);
        }
        return false;
      });
    }
    setMatches(ranges);
    setMatchIndex(0);
  }, [query, searchOpen, blocks, editor]);

  useEffect(() => {
    const viewport = view.current;
    if (!viewport || !matches.length) return;
    return addSearchHighlights(viewport.ownerDocument, 'yd-blocknote-search-match', matches);
  }, [matches]);

  useEffect(() => {
    const match = matches[matchIndex];
    const viewport = view.current;
    if (!searchOpen || !match || !viewport) return;
    const bounds = viewport.getBoundingClientRect();
    const target = match.getBoundingClientRect();
    if (target.top < bounds.top || target.bottom > bounds.bottom) {
      viewport.scrollTop += target.top - bounds.top - (viewport.clientHeight - target.height) / 2;
    }
    return addSearchHighlights(viewport.ownerDocument, 'yd-blocknote-search-current', [match], 1);
  }, [searchOpen, matches, matchIndex, isFullscreen]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const doc = element.ownerDocument;
    const syncFullscreen = () => setFullscreen(doc.fullscreenElement === element);
    doc.addEventListener('fullscreenchange', syncFullscreen);
    return () => doc.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  async function toggleFullscreen() {
    const element = section.current;
    if (!element) return;
    if (fillViewport) {
      setFillViewport(false);
    } else if (element.ownerDocument.fullscreenElement === element) {
      await element.ownerDocument.exitFullscreen();
    } else {
      try {
        await element.requestFullscreen();
      } catch {
        setFillViewport(true);
      }
    }
  }

  function format(type: 'paragraph' | 'heading', level?: 1 | 2 | 3) {
    const { block } = editor.getTextCursorPosition();
    editor.updateBlock(block, type === 'heading' ? { type, props: { level } } : { type });
    editor.focus();
  }

  function insert(type: 'paragraph' | 'bulletListItem' | 'numberedListItem' | 'table') {
    const { block } = editor.getTextCursorPosition();
    const nextBlock: PartialBlock = type === 'table'
      ? { type, content: { type: 'tableContent', rows: [{ cells: ['', ''] }, { cells: ['', ''] }] } }
      : { type };
    const [added] = editor.insertBlocks([nextBlock], block, 'after');
    if (added && type !== 'table') editor.setTextCursorPosition(added);
    editor.focus();
  }

  const fullscreenLabel = isFullscreen ? '退出全屏' : '全屏';
  const outlineItem = (
    <DropdownMenuItem aria-controls={outlineOpen ? outlineId : undefined}
      onClick={() => setOutlineOpen(!outlineOpen)}>{outlineOpen ? '隐藏大纲' : '显示大纲'}</DropdownMenuItem>
  );
  const customItems = menuItems?.length ? <>
    <DropdownMenuSeparator />
    {menuItems.map(({ id, label, disabled, onSelect }) => (
      <DropdownMenuItem key={id} disabled={disabled} onClick={() => onSelect(editor.document, editor)}>
        {label}
      </DropdownMenuItem>
    ))}
  </> : null;
  const insertItems = <>
    <DropdownMenuItem onClick={() => insert('paragraph')}>段落</DropdownMenuItem>
    <DropdownMenuItem onClick={() => insert('bulletListItem')}>无序列表</DropdownMenuItem>
    <DropdownMenuItem onClick={() => insert('numberedListItem')}>有序列表</DropdownMenuItem>
    <DropdownMenuItem onClick={() => insert('table')}>表格</DropdownMenuItem>
  </>;
  const paragraphItems = <>
    <DropdownMenuItem onClick={() => format('paragraph')}>正文</DropdownMenuItem>
    {([1, 2, 3] as const).map((level) => (
      <DropdownMenuItem key={level} onClick={() => format('heading', level)}>标题 {level}</DropdownMenuItem>
    ))}
  </>;
  const inlineStyleItems = <>
    <DropdownMenuItem onClick={() => editor.toggleStyles({ bold: true })}>加粗</DropdownMenuItem>
    <DropdownMenuItem onClick={() => editor.toggleStyles({ italic: true })}>斜体</DropdownMenuItem>
    <DropdownMenuItem onClick={() => editor.toggleStyles({ underline: true })}>下划线</DropdownMenuItem>
  </>;

  return (
    <section ref={section} className={cn('yd-blocknote', className)} aria-label="文档编辑器"
      data-fullscreen={isFullscreen || undefined} data-fill-viewport={fillViewport || undefined} onKeyDown={(event) => {
        if (fillViewport && event.key === 'Escape' && !event.defaultPrevented) setFillViewport(false);
      }}>
      <div className="yd-blocknote-toolbar" role="group" aria-label="编辑操作">
        <div className="yd-blocknote-toolbar-compact">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="sm" variant="ghost" />}>
              <Menu aria-hidden="true" />菜单<ChevronDown className="yd-blocknote-caret" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="yd-blocknote-menu yd-blocknote-compact-menu"
              container={isFullscreen ? section.current : undefined}>
              {outlineItem}
              <DropdownMenuItem onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? '关闭搜索' : '搜索文档'}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => void toggleFullscreen()}>{fullscreenLabel}</DropdownMenuItem>
              {customItems}
              {!readOnly && <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => editor.undo()}>撤销</DropdownMenuItem>
                <DropdownMenuItem onClick={() => editor.redo()}>重做</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>插入</DropdownMenuLabel>
                  {insertItems}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>段落样式</DropdownMenuLabel>
                  {paragraphItems}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>文字格式</DropdownMenuLabel>
                  {inlineStyleItems}
                </DropdownMenuGroup>
              </>}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="yd-blocknote-toolbar-wide">
          <div className="yd-blocknote-toolbar-group">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" variant="ghost" />}>
                <Menu aria-hidden="true" />菜单<ChevronDown className="yd-blocknote-caret" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="yd-blocknote-menu" container={isFullscreen ? section.current : undefined}>
                {outlineItem}
                {customItems}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {!readOnly && expanded && <>
            <div className="yd-blocknote-toolbar-group">
              <Button size="icon-sm" variant="ghost" aria-label="撤销" title="撤销" onClick={() => editor.undo()}><Undo2 aria-hidden="true" /></Button>
              <Button size="icon-sm" variant="ghost" aria-label="重做" title="重做" onClick={() => editor.redo()}><Redo2 aria-hidden="true" /></Button>
            </div>
            <div className="yd-blocknote-toolbar-group">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button size="sm" variant="ghost" />}>
                  <CirclePlus aria-hidden="true" />插入<ChevronDown className="yd-blocknote-caret" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="yd-blocknote-menu" container={isFullscreen ? section.current : undefined}>
                  {insertItems}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="yd-blocknote-toolbar-group">
              <DropdownMenu>
                <DropdownMenuTrigger aria-label={`段落样式，当前${paragraphStyle}`} render={<Button size="sm" variant="ghost" />}>
                  {paragraphStyle}<ChevronDown className="yd-blocknote-caret" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="yd-blocknote-menu" container={isFullscreen ? section.current : undefined}>
                  {paragraphItems}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button size="icon-sm" variant="ghost" aria-label="更多编辑操作" />}>
                  <Ellipsis aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="yd-blocknote-menu" container={isFullscreen ? section.current : undefined}>
                  {inlineStyleItems}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>}
          <div className="yd-blocknote-toolbar-end">
            <Button size="icon-sm" variant="ghost" aria-label="搜索文档" aria-expanded={searchOpen}
              aria-controls={searchOpen ? searchId : undefined} onClick={() => setSearchOpen(!searchOpen)}><Search aria-hidden="true" /></Button>
            <Button size="icon-sm" variant="ghost" aria-label={fullscreenLabel}
              title={fullscreenLabel} onClick={() => void toggleFullscreen()}>
              {isFullscreen ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
            </Button>
            {!readOnly && <Button size="icon-sm" variant="ghost" aria-label={expanded ? '收起编辑工具' : '展开编辑工具'}
              aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              <ChevronDown className={expanded ? undefined : 'yd-blocknote-collapsed'} aria-hidden="true" />
            </Button>}
          </div>
        </div>
      </div>
      {searchOpen && <div className="yd-blocknote-search" id={searchId} role="search">
        <Input autoFocus value={query} aria-label="搜索文档内容" placeholder="搜索文档内容"
          onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              setSearchOpen(false);
            }
            if (event.key === 'Enter' && matches.length) setMatchIndex((index) => (index + 1) % matches.length);
          }} />
        <span role="status">{matches.length ? `${matchIndex + 1} / ${matches.length} 处匹配` : '没有匹配项'}</span>
        <Button size="sm" variant="ghost" disabled={matches.length < 2}
          onClick={() => setMatchIndex((index) => (index + 1) % matches.length)}>下一处</Button>
      </div>}
      <div className="yd-blocknote-layout">
        {outlineOpen && <nav id={outlineId} className="yd-blocknote-outline" aria-label="文档大纲">
          {outline.length === 0 && <p>添加标题后会显示在这里。</p>}
          {outline.map(({ id, title, level }) => (
            <Button key={id} variant="ghost" className="yd-blocknote-outline-item"
              style={{ paddingInlineStart: `${Math.min(level, 4) * 0.5}rem` }} onClick={() => {
                const block = view.current?.querySelector(`.bn-block-outer[data-id="${CSS.escape(id)}"]`);
                block?.scrollIntoView({ block: 'nearest' });
              }}>{title}</Button>
          ))}
        </nav>}
        <div ref={view} className="yd-blocknote-viewport">
          <div className="yd-blocknote-paper" style={{ zoom: zoom / 100 }}>
            <BlockNoteView className="yd-blocknote-surface" editor={editor} theme={theme ?? (dark ? 'dark' : 'light')} editable={!readOnly}
              formattingToolbar={!readOnly} slashMenu={!readOnly} sideMenu={false}
              filePanel={!readOnly} tableHandles={!readOnly}
              portalElements={{ default: floatingPortal ?? undefined }}
              onChange={() => {
                const document = editor.document;
                setBlocks(document);
                setTextLength(Array.from(editor.prosemirrorState.doc.textContent).length);
                onChange?.(document);
              }}
            >
              {!readOnly && <SideMenuController sideMenu={BlockNoteSideMenu} portalElement={floatingPortal ?? undefined} />}
            </BlockNoteView>
          </div>
        </div>
      </div>
      {!readOnly && <div ref={setFloatingPortal} className="yd-blocknote-menu-portal" />}
      <footer className="yd-blocknote-status">
        <span>{readOnly && '只读 · '}{textLength} 个字符</span>
        <div className="yd-blocknote-zoom" role="group" aria-label="文档缩放">
          <Button size="icon-sm" variant="ghost" aria-label="缩小" disabled={zoom <= 75}
            onClick={() => setZoom(zoom - 25)}><Minus aria-hidden="true" /></Button>
          <output aria-label="当前缩放">{zoom}%</output>
          <Button size="icon-sm" variant="ghost" aria-label="放大" disabled={zoom >= 150}
            onClick={() => setZoom(zoom + 25)}><Plus aria-hidden="true" /></Button>
        </div>
      </footer>
    </section>
  );
}
