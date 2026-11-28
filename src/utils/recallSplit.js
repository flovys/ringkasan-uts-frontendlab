import { Children, isValidElement } from 'react';

function extractNodeText(node) {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join('');
  if (isValidElement(node) && node.props && node.props.children) {
    return extractNodeText(node.props.children);
  }
  return '';
}

function isWhitespaceNode(node) {
  return typeof node === 'string' && node.trim() === '';
}

function isNestedListElement(node) {
  return isValidElement(node) && (node.type === 'ul' || node.type === 'ol');
}

function findSeparatorIndex(text, allowArrowOrDash) {
  const colonIdx = text.indexOf(':');
  if (colonIdx !== -1) {
    return colonIdx + 1;
  }
  if (!allowArrowOrDash) return -1;

  for (const token of [' → ', ' — ', ' – ']) {
    const idx = text.indexOf(token);
    if (idx !== -1 && idx <= 60) {
      return idx + token.length;
    }
  }
  return -1;
}

/**
 * Split ReactMarkdown <p> or <li> children into visible term/prompt nodes
 * and blurred explanation nodes for Mode Uji Hafalan.
 */
export function splitTermAndExplanation(children) {
  const rawNodes = Children.toArray(children);

  // If this <li> is a loose list item wrapping <p>, let <p> handle masking itself
  const hasParagraphChild = rawNodes.some(
    (node) => isValidElement(node) && node.type === 'p'
  );
  if (hasParagraphChild) {
    return {
      mode: 'passthrough',
      termNodes: rawNodes,
      explanationNodes: [],
      nestedLists: [],
    };
  }

  const inlineNodes = [];
  const nestedLists = [];
  for (const node of rawNodes) {
    if (nestedLists.length > 0 || isNestedListElement(node)) {
      nestedLists.push(node);
    } else {
      inlineNodes.push(node);
    }
  }

  // Trim leading/trailing whitespace-only strings
  while (inlineNodes.length > 0 && isWhitespaceNode(inlineNodes[0])) {
    inlineNodes.shift();
  }
  while (inlineNodes.length > 0 && isWhitespaceNode(inlineNodes[inlineNodes.length - 1])) {
    inlineNodes.pop();
  }

  if (inlineNodes.length === 0) {
    return {
      mode: 'visible',
      termNodes: [],
      explanationNodes: [],
      nestedLists,
    };
  }

  const fullText = extractNodeText(inlineNodes).trim();

  // Keep introductory prompt lines ending with ":" fully visible
  if (fullText.endsWith(':')) {
    const colonCount = (fullText.match(/:/g) || []).length;
    if (colonCount <= 1 || /^(\*\*)?[^:]+:\s*$/.test(fullText)) {
      return {
        mode: 'visible',
        termNodes: inlineNodes,
        explanationNodes: [],
        nestedLists,
      };
    }
  }

  const firstNode = inlineNodes[0];
  const startsWithTermElement =
    isValidElement(firstNode) && (firstNode.type === 'strong' || firstNode.type === 'em');

  if (!startsWithTermElement) {
    return {
      mode: 'mask-all',
      termNodes: [],
      explanationNodes: inlineNodes,
      nestedLists,
    };
  }

  // Special case: **Sub-CPMK:** `CPMK061-1` — Mampu menjelaskan...
  const firstText = extractNodeText(firstNode).trim();
  const scanLimit = Math.min(inlineNodes.length, 5);
  const startScan = firstText.endsWith(':') ? 1 : 1;

  for (let i = startScan; i < scanLimit; i += 1) {
    const node = inlineNodes[i];
    if (typeof node !== 'string') continue;

    // Look for ":", or " → " / " — " inside the opening prefix
    const splitAt = findSeparatorIndex(node, true);
    if (splitAt > 0) {
      const head = node.slice(0, splitAt);
      const tail = node.slice(splitAt);
      const termNodes = [...inlineNodes.slice(0, i), head];
      const explanationNodes = [
        ...(tail.trim() ? [tail] : []),
        ...inlineNodes.slice(i + 1),
      ];

      if (explanationNodes.length === 0) {
        return {
          mode: 'visible',
          termNodes: inlineNodes,
          explanationNodes: [],
          nestedLists,
        };
      }

      return {
        mode: 'split',
        termNodes,
        explanationNodes,
        nestedLists,
      };
    }
  }

  // Fallback for definitions like "**Frontend development** adalah pengembangan..."
  if (firstNode.type === 'strong' && inlineNodes.length > 1) {
    return {
      mode: 'split',
      termNodes: [firstNode],
      explanationNodes: inlineNodes.slice(1),
      nestedLists,
    };
  }

  return {
    mode: 'mask-all',
    termNodes: [],
    explanationNodes: inlineNodes,
    nestedLists,
  };
}
