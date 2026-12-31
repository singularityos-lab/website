function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

export function withIdentifierBreaks(text) {
  if (!/^\S{25,}$/.test(text)) return text;
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1\u200b$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1\u200b$2')
    .replace(/([_.-])/g, '$1\u200b')
    .replace(/\//g, '/\u200b');
}

function addClass(node, name) {
  node.properties ??= {};
  const current = node.properties.className ?? [];
  const classes = Array.isArray(current) ? current : String(current).split(/\s+/).filter(Boolean);
  if (!classes.includes(name)) classes.push(name);
  node.properties.className = classes;
}

function childrenOf(node, tagName) {
  return (node.children ?? []).filter((child) => child.type === 'element' && child.tagName === tagName);
}

function enhanceTable(table) {
  const head = childrenOf(table, 'thead')[0];
  const headRow = head && childrenOf(head, 'tr')[0];
  const headers = headRow
    ? childrenOf(headRow, 'th').map((cell) => textOf(cell).trim())
    : [];
  if (headers.length === 0) return;

  addClass(table, 'dev-responsive-table');
  if (headers.length >= 4) addClass(table, 'dev-wide-table');
  for (const body of childrenOf(table, 'tbody')) {
    for (const row of childrenOf(body, 'tr')) {
      const cells = (row.children ?? []).filter((cell) => (
        cell.type === 'element' && (cell.tagName === 'td' || cell.tagName === 'th')
      ));
      cells.forEach((cell, index) => {
        if (!headers[index]) return;
        cell.properties ??= {};
        cell.properties['data-label'] = headers[index];
        cell.children = [{
          type: 'element',
          tagName: 'div',
          properties: { className: ['dev-table-value'] },
          children: cell.children,
        }];
      });
    }
  }
}

function visit(node, insidePre = false, insideHeading = false) {
  const childInsideHeading = insideHeading || (node.type === 'element' && /^h[1-6]$/.test(node.tagName));
  if (node.type === 'element' && node.tagName === 'table') enhanceTable(node);
  if (node.type === 'element' && node.tagName === 'p') {
    const text = textOf(node).trim();
    if (/^[A-Z][A-Za-z0-9_]*(?:\.[A-Z][A-Za-z0-9_]*)+\.?$/.test(text)) {
      addClass(node, 'dev-qualified-name');
    }
  }
  if (node.type === 'element' && node.tagName === 'code' && !insidePre) {
    const raw = textOf(node);
    const length = raw.trim().length;
    if (insideHeading && raw === raw.trim() && node.children?.length === 1 && node.children[0].type === 'text') {
      node.children = [{ type: 'text', value: withIdentifierBreaks(raw) }];
    }
    if (length > 0 && length <= 32) addClass(node, 'dev-inline-code-short');
  }
  const childInsidePre = insidePre || (node.type === 'element' && node.tagName === 'pre');
  for (const child of node.children ?? []) visit(child, childInsidePre, childInsideHeading);
}

export default function developerMarkdown() {
  return (tree) => visit(tree);
}
