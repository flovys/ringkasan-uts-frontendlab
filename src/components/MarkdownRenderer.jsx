import { Children, cloneElement, isValidElement, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Check, Copy } from 'lucide-react';
import MermaidDiagramBlock from './MermaidDiagramBlock';
import { splitTermAndExplanation } from '../utils/recallSplit';

function extractText(node) {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && node.props && node.props.children) {
    return extractText(node.props.children);
  }
  return '';
}

function RecallMask({ children }) {
  const [revealed, setRevealed] = useState(false);

  const nodes = Children.toArray(children);
  let leadingSpace = '';
  if (nodes.length > 0 && typeof nodes[0] === 'string') {
    const match = /^(\s+)(.*)$/s.exec(nodes[0]);
    if (match) {
      leadingSpace = match[1];
      nodes[0] = match[2];
    }
  }

  return (
    <>
      {leadingSpace}
      <span
        role="button"
        tabIndex={0}
        aria-pressed={revealed}
        onClick={() => setRevealed((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setRevealed((prev) => !prev);
          }
        }}
        title={revealed ? 'Klik untuk sembunyikan penjelasan' : 'Klik untuk intip penjelasan'}
        className={`cursor-pointer rounded px-1 transition select-none print:!bg-transparent print:!blur-none ${
          revealed
            ? 'bg-amber-100/70 text-stone-900 dark:bg-amber-500/15 dark:text-stone-100'
            : 'bg-stone-200/70 blur-[5px] hover:blur-[3px] dark:bg-stone-700/70'
        }`}
      >
        {nodes}
      </span>
    </>
  );
}

function renderRecallSplit(children) {
  const { mode, termNodes, explanationNodes, nestedLists } =
    splitTermAndExplanation(children);

  if (mode === 'passthrough' || mode === 'visible') {
    return (
      <>
        {termNodes}
        {nestedLists}
      </>
    );
  }

  if (mode === 'mask-all') {
    return (
      <>
        <RecallMask>{explanationNodes}</RecallMask>
        {nestedLists}
      </>
    );
  }

  return (
    <>
      {termNodes}
      <RecallMask>{explanationNodes}</RecallMask>
      {nestedLists}
    </>
  );
}

function RecallParagraph({ children, ...props }) {
  return <p {...props}>{renderRecallSplit(children)}</p>;
}

function RecallListItem({ children, ...props }) {
  return <li {...props}>{renderRecallSplit(children)}</li>;
}

function RecallTableRow({ children, ...props }) {
  let tdIndex = 0;
  const mapped = Children.map(children, (child) => {
    if (!isValidElement(child) || child.type !== 'td') {
      return child;
    }
    const currentIdx = tdIndex;
    tdIndex += 1;
    if (currentIdx === 0) {
      return child;
    }
    return cloneElement(child, {
      children: <RecallMask>{child.props.children}</RecallMask>,
    });
  });
  return <tr {...props}>{mapped}</tr>;
}

function PreBlock({ children, ...props }) {
  const [copied, setCopied] = useState(false);

  const codeChild = Array.isArray(children) ? children[0] : children;
  const className = codeChild?.props?.className || '';
  const langMatch = /language-([a-z0-9_-]+)/i.exec(className);
  const langLabel = langMatch ? langMatch[1].toUpperCase() : 'KODE';
  const raw = extractText(children).replace(/\n$/, '');

  if (langLabel === 'MERMAID') {
    return <MermaidDiagramBlock code={raw} />;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="no-print flex items-center justify-between border-b border-stone-200 bg-stone-100/80 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-900/90 dark:text-stone-400">
        <span>{langLabel}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-stone-600 transition hover:bg-stone-200/80 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          aria-label="Salin kode"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>
      <pre {...props}>{children}</pre>
    </div>
  );
}

export default function MarkdownRenderer({ content, recallMode = false }) {
  return (
    <div className="editorial-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: PreBlock,
          ...(recallMode
            ? {
                p: RecallParagraph,
                li: RecallListItem,
                tr: RecallTableRow,
              }
            : {}),
          table: ({ children, ...props }) => (
            <div className="table-wrap">
              <table {...props}>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
