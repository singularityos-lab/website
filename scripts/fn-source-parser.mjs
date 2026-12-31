/**
 * fn-source-parser.mjs — direct Foundation .fn public-API parser and Markdown renderer.
 *
 * Fallback for packages where `foundationc documentation` panics: parses the .fn
 * sources directly and renders the same kind of reference page body, without
 * running the compiler. Intended to back fn-reference.mjs (integrated by the
 * caller).
 *
 * Export:
 *   sourceReference(pkg) -> Promise<{ body, declarations, files, warnings }>
 *     pkg         { dir, name, version, source = 'src' }
 *     body        Markdown page body, final shape (see "Output format" below).
 *                 Do NOT apply fn-reference.mjs transform() to it; it is already
 *                 in the post-transform shape the website publishes.
 *     declarations  number of exported top-level declarations (the count that
 *                 fn-reference.mjs shows as "Exported declarations").
 *     files       number of .fn files read under pkg.dir/pkg.source.
 *     warnings    string[] of unsupported constructs and parse anomalies,
 *                 formatted "<file>:<line>: <message>" with package-relative
 *                 file names only. No local (absolute) paths anywhere.
 *
 * Visibility rule (documented Foundation case rule): a declaration or member
 * whose name starts with an uppercase letter is exported; a lowercase or '_'
 * initial is internal and skipped, together with its documentation.
 *
 * Documentation: contiguous runs of // and /// lines immediately above a
 * declaration (attribute lines in between are allowed) attach to it by
 * position. A blank line detaches. Comment text is rendered as plain Markdown
 * (the leading // or /// and one space are stripped).
 *
 * Supported constructs:
 *   - package / import statements (package name recorded, imports skipped)
 *   - struct, contract, enum, service, union declarations with generic
 *     parameter lists and `implements` / `extends` lists; union members are
 *     rendered as variants carrying their payload types (`I i32`), like enum
 *     variants carry payloads (`Text(String)`)
 *   - fields (struct/service bodies) and enum/union variants, in source order
 *   - fn / task / ctor / action, top-level and as members, with multiline
 *     signatures (parameter lists, return types and extern `as <symbol>`
 *     suffixes may continue on the next line), generic constraints,
 *     parameter attributes and extern prefixes; bodies are skipped with
 *     brace/string/comment awareness
 *   - `methods Type { ... }` distributed blocks, merged into the owner type
 *   - extern/export prefixed declarations (fn supported; values warned)
 *   - declaration attributes (@...) skipped, including inside parameter lists
 *
 * Unsupported constructs are skipped with a warning rather than rendered with
 * invented semantics: top-level/member values (var/const/export var), nested
 * type declarations, unrecognized constructs.
 *
 * Output format (deterministic):
 *   Single package (the normal case):
 *     ## Types | ## Unions | ## Contracts | ## Enums | ## Services | ## Functions
 *     ### `Name`            declaration, sorted by name (code-unit order)
 *     #### Fields/Methods/Variants   subsection
 *     ##### `Member`        member; methods sorted by name, fields and
 *                           variants in source order
 *     Signature fences are ```foundation blocks. Type fences read
 *     `struct Name<T>`; `Implements: \`A\`, \`B\`.` and `Extends: \`A\`.`
 *     lines follow when present.
 *   Multiple package statements found in one source tree (defensive case,
 *   warned): each package gets a `## Package \`name\`` heading (sorted) and
 *   every level above shifts down by one, mirroring the raw SDK shape.
 *   Sections appear in the fixed order above and only when non-empty.
 *
 * Known deliberate differences from `foundationc documentation` output
 * (verified against the cells SDK oracle as data-only comparison):
 *   - signatures are rendered as written in the source: the SDK adds the
 *     owner's generic parameters to method signatures (fn Clone<T>(self))
 *     and strips import qualifiers (collections.Cloner<T> -> Cloner<T>);
 *     this parser does neither.
 *   - contract members use the same #### Methods / ##### `name` structure as
 *     struct members instead of the SDK's inconsistent plain "Methods:" line.
 *
 * Limitations:
 *   - one declaration per line is assumed after a declaration ends (true for
 *     all sampled sources); text after a declaration on the same line is
 *     skipped as a trailing comment.
 *   - a signature continues on the next line only when no return-type token
 *     was scanned yet, or for an extern `as <symbol>` line or an Allman
 *     brace; a body-less member without any return type followed by a field
 *     line would be misread (no such case exists in the sampled corpus).
 *   - no char literals exist in the sampled corpus; only "..." strings with
 *     backslash escapes are recognized, plus // line comments and,
 *     defensively, C-style block comments.
 *   - angle-bracket depth is tracked in signature/field spans; comparison
 *     operators inside those spans would confuse it (none exist in signatures
 *     in the sampled corpus).
 *   - symlinked directories are not followed when walking the source tree.
 */

import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function compareCodeUnits(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function isPublicName(name) {
  return name.length > 0 && name[0] >= 'A' && name[0] <= 'Z';
}

function isIdChar(c) {
  return c !== undefined && ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_');
}

const MEMBER_KEYWORDS = new Set([
  'package', 'import', 'struct', 'contract', 'enum', 'service', 'union',
  'methods', 'fn', 'task', 'ctor', 'action', 'extern', 'export', 'var', 'const',
]);

const FUNCTION_KEYWORDS = new Set(['fn', 'task', 'ctor', 'action']);

const VALUE_CONTINUATION = new Set(['=', ',', '+', '-', '*', '/', '%', '&', '|', '<', '>', ':', '.']);

/** Strip a // or /// comment line to its documentation text. */
function docLineText(raw) {
  let s = raw.replace(/[ \t\r]+$/, '').replace(/^[ \t]+/, '');
  s = s.replace(/^\/{2,3}/, '');
  if (s.startsWith(' ')) s = s.slice(1);
  return s;
}

/**
 * Normalize a raw signature span to one line: comments become whitespace,
 * whitespace runs collapse to single spaces (string literals stay verbatim),
 * and spaces before , ) ] > and after ( [ < are removed.
 */
function normalizeSignature(raw) {
  const out = [];
  const noSpaceBefore = new Set([',', ')', ']', '>']);
  const noSpaceAfter = new Set(['(', '[', '<']);
  const last = () => (out.length ? out[out.length - 1] : '');
  let i = 0;
  let pendingSpace = false;
  const pushSpaceIfNeeded = (next) => {
    if (pendingSpace && out.length && !noSpaceAfter.has(last()) && !noSpaceBefore.has(next)) out.push(' ');
    pendingSpace = false;
  };
  while (i < raw.length) {
    const c = raw[i];
    if (c === '"') {
      pushSpaceIfNeeded('"');
      out.push(c);
      i++;
      while (i < raw.length) {
        const d = raw[i];
        out.push(d);
        i++;
        if (d === '\\') {
          if (i < raw.length) { out.push(raw[i]); i++; }
          continue;
        }
        if (d === '"') break;
      }
      continue;
    }
    if (c === '/' && raw[i + 1] === '/') {
      while (i < raw.length && raw[i] !== '\n') i++;
      pendingSpace = true;
      continue;
    }
    if (c === '/' && raw[i + 1] === '*') {
      i += 2;
      while (i < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i++;
      i += 2;
      pendingSpace = true;
      continue;
    }
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') {
      pendingSpace = true;
      i++;
      continue;
    }
    pushSpaceIfNeeded(c);
    out.push(c);
    i++;
  }
  return out.join('').trim();
}

// ---------------------------------------------------------------------------
// Per-file parser: a char-level cursor with line awareness. The main loops
// keep the invariant that they always resume at a line start, which is what
// makes position-based documentation attachment and blank-line detaching
// well defined.
// ---------------------------------------------------------------------------

class FileParser {
  constructor(text, file, warnings) {
    this.text = text;
    this.pos = 0;
    this.file = file;
    this.warnings = warnings;
    this.packageName = null;
    this.decls = [];
    this.methodsBlocks = [];
    this.lineStarts = [0];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === '\n') this.lineStarts.push(i + 1);
    }
  }

  eof() { return this.pos >= this.text.length; }

  peek(offset = 0) { return this.text[this.pos + offset]; }

  line() {
    let lo = 0;
    let hi = this.lineStarts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (this.lineStarts[mid] <= this.pos) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  }

  warn(line, message) {
    this.warnings.push(`${this.file}:${line}: ${message}`);
  }

  skipInlineSpace() {
    while (!this.eof()) {
      const c = this.peek();
      if (c === ' ' || c === '\t' || c === '\r') this.pos++;
      else break;
    }
  }

  /** Skip whitespace including line breaks, plus comments (header spans). */
  skipHeaderSpace() {
    for (;;) {
      this.skipInlineSpace();
      if (this.eof()) return;
      const c = this.peek();
      if (c === '\n') { this.pos++; continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      return;
    }
  }

  /** Consume to the end of the line, leaving pos on the '\n' (or EOF). */
  skipToLineEnd() {
    while (!this.eof() && this.peek() !== '\n') this.pos++;
  }

  /** Consume to and including the next '\n'. */
  skipToNextLine() {
    this.skipToLineEnd();
    if (this.peek() === '\n') this.pos++;
  }

  skipString() {
    this.pos++; // opening quote
    while (!this.eof()) {
      const c = this.peek();
      if (c === '\\') { this.pos += 2; continue; }
      this.pos++;
      if (c === '"') break;
    }
  }

  skipLineComment() {
    while (!this.eof() && this.peek() !== '\n') this.pos++;
  }

  skipBlockComment() {
    this.pos += 2;
    while (!this.eof() && !(this.peek() === '*' && this.peek(1) === '/')) this.pos++;
    this.pos += 2;
  }

  /** Pos must be on the opening character; consumes the balanced span. */
  skipBalanced(open, close) {
    const start = this.pos;
    let depth = 0;
    while (!this.eof()) {
      const c = this.peek();
      if (c === '"') { this.skipString(); continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === open) { depth++; this.pos++; continue; }
      if (c === close) {
        depth--;
        this.pos++;
        if (depth <= 0) break;
        continue;
      }
      this.pos++;
    }
    return this.text.slice(start, this.pos);
  }

  /** Pos is just after an opening '{'; consume to the matching '}'. */
  skipBodyAfterOpen() {
    let depth = 1;
    while (!this.eof() && depth > 0) {
      const c = this.peek();
      if (c === '"') { this.skipString(); continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === '{') depth++;
      else if (c === '}') depth--;
      this.pos++;
    }
  }

  readIdentifier() {
    const start = this.pos;
    while (!this.eof() && isIdChar(this.peek())) this.pos++;
    return this.text.slice(start, this.pos);
  }

  atWord(word) {
    if (!this.text.startsWith(word, this.pos)) return false;
    const before = this.pos > 0 ? this.text[this.pos - 1] : '';
    const after = this.text[this.pos + word.length];
    return !isIdChar(before) && !isIdChar(after);
  }

  /**
   * Consume an unrecognized construct: to the end of the line, continuing
   * while (), [] or {} are unbalanced. A '}' at depth 0 is consumed when
   * consumeClose is set (top level) and left for the enclosing loop otherwise.
   */
  skipConstruct(consumeClose) {
    let paren = 0;
    let bracket = 0;
    let brace = 0;
    while (!this.eof()) {
      const c = this.peek();
      if (c === '"') { this.skipString(); continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === '(') paren++;
      else if (c === ')') paren = Math.max(0, paren - 1);
      else if (c === '[') bracket++;
      else if (c === ']') bracket = Math.max(0, bracket - 1);
      else if (c === '{') brace++;
      else if (c === '}') {
        if (brace === 0) {
          if (consumeClose) this.pos++;
          return;
        }
        brace--;
      }
      if (c === '\n' && paren === 0 && bracket === 0 && brace === 0) return;
      this.pos++;
    }
  }

  /** Collect a contiguous run of // and /// lines as documentation text. */
  collectDocBlock() {
    const lines = [];
    while (!this.eof()) {
      const save = this.pos;
      this.skipInlineSpace();
      if (this.peek() === '/' && this.peek(1) === '/') {
        const start = this.pos;
        this.skipToLineEnd();
        lines.push(docLineText(this.text.slice(start, this.pos)));
        if (this.peek() === '\n') this.pos++;
        continue;
      }
      this.pos = save;
      break;
    }
    return lines;
  }

  /** Consume an @attribute (dotted name plus optional balanced arguments) and its line. */
  skipAttribute() {
    this.pos++; // '@'
    while (!this.eof() && (isIdChar(this.peek()) || this.peek() === '.')) this.pos++;
    this.skipInlineSpace();
    if (this.peek() === '(') this.skipBalanced('(', ')');
    this.skipToNextLine();
  }

  // -------------------------------------------------------------------------
  // Top level
  // -------------------------------------------------------------------------

  parseTopLevel() {
    let pendingDoc = null;
    while (!this.eof()) {
      this.skipInlineSpace();
      if (this.eof()) break;
      const c = this.peek();
      if (c === '\n') { this.pos++; pendingDoc = null; continue; }
      if (c === '/' && this.peek(1) === '/') { pendingDoc = this.collectDocBlock(); continue; }
      if (c === '@') { this.skipAttribute(); continue; }
      const doc = pendingDoc;
      pendingDoc = null;
      const before = this.pos;
      this.parseDeclaration(doc);
      if (this.pos === before) this.pos++; // malformed input: always advance
      this.skipToNextLine();
    }
  }

  parseDeclaration(doc) {
    const startLine = this.line();
    const start = this.pos;
    const word = this.readIdentifier();
    if (!word) {
      this.warn(startLine, `unrecognized construct '${this.peek() ?? ''}'; skipped`);
      this.skipConstruct(true);
      return;
    }
    switch (word) {
      case 'package': {
        this.skipInlineSpace();
        const nameStart = this.pos;
        this.skipToLineEnd();
        const name = this.text.slice(nameStart, this.pos).trim();
        if (name) this.packageName = name;
        else this.warn(startLine, 'package statement without a name');
        return;
      }
      case 'import':
        this.skipToLineEnd();
        return;
      case 'struct':
      case 'contract':
      case 'enum':
      case 'service':
      case 'union':
        this.parseTypeDecl(word, doc, startLine);
        return;
      case 'methods':
        this.parseMethodsBlock(startLine);
        return;
      case 'fn':
      case 'task':
      case 'ctor':
      case 'action':
        this.parseFunction(word, 'top', null, doc, start, startLine);
        return;
      case 'extern':
      case 'export':
        this.parsePrefixed(word, doc, start, startLine);
        return;
      case 'var':
      case 'const':
        this.parseValue(word, startLine);
        return;
      default:
        this.warn(startLine, `unrecognized top-level construct '${word}'; skipped`);
        this.skipConstruct(true);
    }
  }

  // -------------------------------------------------------------------------
  // Type declarations
  // -------------------------------------------------------------------------

  parseTypeDecl(kind, doc, startLine) {
    this.skipHeaderSpace();
    const name = this.readIdentifier();
    if (!name) {
      this.warn(startLine, `expected a name after '${kind}'; skipped`);
      this.skipConstruct(true);
      return;
    }
    this.skipHeaderSpace();
    let generics = '';
    if (this.peek() === '<') generics = normalizeSignature(this.skipBalanced('<', '>'));
    const implementsList = [];
    const extendsList = [];
    // Header tokens until the opening brace; line breaks inside the header are tolerated.
    for (;;) {
      this.skipHeaderSpace();
      if (this.eof()) {
        this.warn(startLine, `unterminated ${kind} declaration '${name}'`);
        return;
      }
      const c = this.peek();
      if (c === '{') { this.pos++; break; }
      if (this.atWord('implements') || this.atWord('extends')) {
        const isExtends = this.atWord('extends');
        this.pos += isExtends ? 'extends'.length : 'implements'.length;
        const target = isExtends ? extendsList : implementsList;
        for (;;) {
          this.skipHeaderSpace();
          const refStart = this.pos;
          this.readTypeRef();
          const ref = normalizeSignature(this.text.slice(refStart, this.pos));
          if (ref) target.push(ref);
          this.skipHeaderSpace();
          if (this.peek() === ',') { this.pos++; continue; }
          break;
        }
        continue;
      }
      this.warn(startLine, `unsupported ${kind} header of '${name}' near '${c}'; skipped`);
      this.skipConstruct(true);
      return;
    }
    if (!isPublicName(name)) {
      this.skipBodyAfterOpen(); // internal type: body skipped with its members
      return;
    }
    const decl = {
      kind,
      name,
      generics,
      implements: implementsList,
      extends: extendsList,
      doc: doc ?? [],
      fields: [],
      methods: [],
      variants: [],
      file: this.file,
      line: startLine,
    };
    // Enum and union bodies both hold named alternatives with optional
    // payloads (`Text(String)` in enums, `I i32` in unions), in source order.
    if (kind === 'enum' || kind === 'union') this.parseEnumBody(decl);
    else this.parseTypeBody(decl);
    this.decls.push(decl);
  }

  /** Read a type reference: dotted identifier plus optional generics. */
  readTypeRef() {
    while (!this.eof() && (isIdChar(this.peek()) || this.peek() === '.')) this.pos++;
    this.skipInlineSpace();
    if (this.peek() === '<') this.skipBalanced('<', '>');
  }

  /**
   * Scan from pos to the end of the logical line, continuing while paren,
   * bracket or angle depth is non-zero. Returns the span from `start`.
   */
  scanSpanToLineEnd(start) {
    let paren = 0;
    let bracket = 0;
    let angle = 0;
    while (!this.eof()) {
      const c = this.peek();
      if (c === '"') { this.skipString(); continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === '(') { paren++; this.pos++; continue; }
      if (c === ')') { paren = Math.max(0, paren - 1); this.pos++; continue; }
      if (c === '[') { bracket++; this.pos++; continue; }
      if (c === ']') { bracket = Math.max(0, bracket - 1); this.pos++; continue; }
      if (c === '<') { angle++; this.pos++; continue; }
      if (c === '>') { angle = Math.max(0, angle - 1); this.pos++; continue; }
      if (c === '\n' && paren === 0 && bracket === 0 && angle === 0) break;
      this.pos++;
    }
    return this.text.slice(start, this.pos);
  }

  // -------------------------------------------------------------------------
  // Type bodies: struct / contract / service members
  // -------------------------------------------------------------------------

  parseTypeBody(decl) {
    let pendingDoc = null;
    while (!this.eof()) {
      this.skipInlineSpace();
      if (this.eof()) break;
      const c = this.peek();
      if (c === '\n') { this.pos++; pendingDoc = null; continue; }
      if (c === '}') { this.pos++; return; }
      if (c === '/' && this.peek(1) === '/') { pendingDoc = this.collectDocBlock(); continue; }
      if (c === '@') { this.skipAttribute(); continue; }
      const doc = pendingDoc;
      pendingDoc = null;
      const before = this.pos;
      this.parseMember(decl, doc);
      if (this.pos === before) this.pos++;
      this.skipToNextLine();
    }
    this.warn(this.line(), `unterminated ${decl.kind} body of '${decl.name}'`);
  }

  parseMember(decl, doc) {
    const startLine = this.line();
    const start = this.pos;
    const word = this.readIdentifier();
    if (!word) {
      this.warn(startLine, `unrecognized member in ${decl.kind} '${decl.name}'; skipped`);
      this.skipConstruct(false);
      return;
    }
    if (FUNCTION_KEYWORDS.has(word)) {
      this.parseFunction(word, 'type', decl, doc, start, startLine);
      return;
    }
    if (MEMBER_KEYWORDS.has(word)) {
      this.warn(startLine, `unsupported member '${word}' in ${decl.kind} '${decl.name}'; skipped`);
      this.skipConstruct(false);
      return;
    }
    // Field: name plus type, possibly wrapped across lines.
    const raw = this.scanSpanToLineEnd(start);
    const signature = normalizeSignature(raw);
    if (isPublicName(word)) {
      decl.fields.push({ name: word, signature, doc: doc ?? [], file: this.file, line: startLine });
    }
  }

  // -------------------------------------------------------------------------
  // Enum and union bodies: variants in source order
  // -------------------------------------------------------------------------

  parseEnumBody(decl) {
    let pendingDoc = null;
    while (!this.eof()) {
      this.skipInlineSpace();
      if (this.eof()) break;
      const c = this.peek();
      if (c === '\n') { this.pos++; pendingDoc = null; continue; }
      if (c === '}') { this.pos++; return; }
      if (c === '/' && this.peek(1) === '/') { pendingDoc = this.collectDocBlock(); continue; }
      if (c === '@') { this.skipAttribute(); continue; }
      const doc = pendingDoc;
      pendingDoc = null;
      const startLine = this.line();
      const start = this.pos;
      const word = this.readIdentifier();
      if (!word || MEMBER_KEYWORDS.has(word)) {
        this.warn(startLine, `unsupported variant '${word || this.peek() || ''}' in ${decl.kind} '${decl.name}'; skipped`);
        this.skipConstruct(false);
        this.skipToNextLine();
        continue;
      }
      const raw = this.scanSpanToLineEnd(start);
      const signature = normalizeSignature(raw);
      if (isPublicName(word)) {
        decl.variants.push({ name: word, signature, doc: doc ?? [], file: this.file, line: startLine });
      }
      this.skipToNextLine();
    }
    this.warn(this.line(), `unterminated ${decl.kind} body of '${decl.name}'`);
  }

  // -------------------------------------------------------------------------
  // methods Type { ... } distributed blocks
  // -------------------------------------------------------------------------

  parseMethodsBlock(startLine) {
    this.skipInlineSpace();
    const ownerName = this.readIdentifier();
    if (!ownerName) {
      this.warn(startLine, "expected a type name after 'methods'; skipped");
      this.skipConstruct(true);
      return;
    }
    this.skipInlineSpace();
    if (this.peek() === '<') this.skipBalanced('<', '>'); // generic owner, matched by base name
    for (;;) {
      if (this.eof()) {
        this.warn(startLine, `unterminated methods block for '${ownerName}'`);
        return;
      }
      const c = this.peek();
      if (c === ' ' || c === '\t' || c === '\r' || c === '\n') { this.pos++; continue; }
      if (c === '{') break;
      this.warn(startLine, `unsupported methods header for '${ownerName}'; skipped`);
      this.skipConstruct(true);
      return;
    }
    this.pos++; // consume '{'
    const block = { owner: ownerName, members: [], file: this.file, line: startLine };
    this.parseMethodsBody(block);
    this.methodsBlocks.push(block);
  }

  parseMethodsBody(block) {
    let pendingDoc = null;
    while (!this.eof()) {
      this.skipInlineSpace();
      if (this.eof()) break;
      const c = this.peek();
      if (c === '\n') { this.pos++; pendingDoc = null; continue; }
      if (c === '}') { this.pos++; return; }
      if (c === '/' && this.peek(1) === '/') { pendingDoc = this.collectDocBlock(); continue; }
      if (c === '@') { this.skipAttribute(); continue; }
      const doc = pendingDoc;
      pendingDoc = null;
      const startLine = this.line();
      const start = this.pos;
      const word = this.readIdentifier();
      if (FUNCTION_KEYWORDS.has(word)) {
        this.parseFunction(word, 'methods', block, doc, start, startLine);
      } else {
        this.warn(startLine, `unsupported member '${word || this.peek() || ''}' in methods block for '${block.owner}'; skipped`);
        this.skipConstruct(false);
      }
      this.skipToNextLine();
    }
    this.warn(this.line(), `unterminated methods block for '${block.owner}'`);
  }

  // -------------------------------------------------------------------------
  // Functions: fn / task / ctor / action, top-level and members
  // -------------------------------------------------------------------------

  parseFunction(keyword, context, owner, doc, sigStart, startLine) {
    this.skipInlineSpace();
    const name = this.readIdentifier();
    if (!name) {
      this.warn(startLine, `expected a name after '${keyword}'; skipped`);
      this.skipConstruct(context === 'top');
      return;
    }
    this.skipInlineSpace();
    if (this.peek() === '<') this.skipBalanced('<', '>');
    this.skipInlineSpace();
    if (this.peek() === '(') {
      this.skipBalanced('(', ')');
    } else {
      this.warn(startLine, `expected a parameter list in '${name}'; skipped`);
      this.skipConstruct(context === 'top');
      return;
    }
    const end = this.scanSignatureEnd(startLine, name);
    const signature = normalizeSignature(this.text.slice(sigStart, end.stop));
    if (end.body) this.skipBalanced('{', '}'); // pos is on the opening brace
    if (!isPublicName(name)) return;
    const member = { kind: keyword, name, signature, doc: doc ?? [], file: this.file, line: startLine };
    if (context === 'top') {
      this.decls.push({
        kind: 'function',
        name,
        generics: '',
        implements: [],
        extends: [],
        signature,
        doc: doc ?? [],
        fields: [],
        methods: [],
        variants: [],
        file: this.file,
        line: startLine,
      });
    } else if (context === 'type') {
      owner.methods.push(member);
    } else {
      owner.members.push(member);
    }
  }

  /**
   * Scan the return type and suffix of a function signature. Stops at the
   * opening body brace (body: true) or at a depth-0 newline (body: false).
   * A signature may continue on the next line: an Allman-style body brace,
   * an extern `as <symbol>` suffix, or the return type itself when no return
   * token has been scanned yet. A next line that starts a new declaration
   * (keyword, attribute, comment, closing brace, blank) always ends the
   * signature. An `as <symbol>` suffix at depth 0 stays inside the span.
   */
  scanSignatureEnd(startLine, name) {
    let paren = 0;
    let bracket = 0;
    let angle = 0;
    let sawReturnToken = false;
    while (!this.eof()) {
      const c = this.peek();
      if (c === '"') { this.skipString(); sawReturnToken = true; continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === '(') { paren++; sawReturnToken = true; this.pos++; continue; }
      if (c === ')') { paren = Math.max(0, paren - 1); sawReturnToken = true; this.pos++; continue; }
      if (c === '[') { bracket++; sawReturnToken = true; this.pos++; continue; }
      if (c === ']') { bracket = Math.max(0, bracket - 1); sawReturnToken = true; this.pos++; continue; }
      if (c === '<') { angle++; sawReturnToken = true; this.pos++; continue; }
      if (c === '>') { angle = Math.max(0, angle - 1); sawReturnToken = true; this.pos++; continue; }
      if (paren === 0 && bracket === 0 && angle === 0) {
        if (c === '{') return { stop: this.pos, body: true };
        if (c === '\n') {
          const save = this.pos;
          this.pos++;
          this.skipInlineSpace();
          const next = this.peek();
          if (next === '{') return { stop: save, body: true }; // Allman body; pos on '{'
          if (this.eof() || next === '\n' || next === '}' || next === '@'
            || (next === '/' && this.peek(1) === '/')) {
            this.pos = save;
            return { stop: save, body: false };
          }
          const wordStart = this.pos;
          const word = this.readIdentifier();
          this.pos = wordStart;
          if (word === 'as') continue; // extern symbol on the next line
          if (MEMBER_KEYWORDS.has(word)) { this.pos = save; return { stop: save, body: false }; }
          if (!sawReturnToken) continue; // return type continues on the next line
          this.pos = save;
          return { stop: save, body: false };
        }
        if (this.atWord('as')) {
          this.pos += 2;
          this.skipInlineSpace();
          this.readIdentifier();
          sawReturnToken = true;
          continue;
        }
      }
      if (c !== ' ' && c !== '\t' && c !== '\r') sawReturnToken = true;
      this.pos++;
    }
    this.warn(startLine, `unterminated signature of '${name}'`);
    return { stop: this.pos, body: false };
  }

  // -------------------------------------------------------------------------
  // extern / export prefixes and value declarations
  // -------------------------------------------------------------------------

  parsePrefixed(prefix, doc, sigStart, startLine) {
    this.skipInlineSpace();
    let word = this.readIdentifier();
    if (word === 'c') {
      this.skipInlineSpace();
      word = this.readIdentifier();
    }
    if (word === 'fn') {
      this.parseFunction('fn', 'top', null, doc, sigStart, startLine);
      return;
    }
    if (word === 'var' || word === 'const') {
      this.parseValue(word, startLine);
      return;
    }
    this.warn(startLine, `unsupported '${prefix}${word ? ` ${word}` : ''}' declaration; skipped`);
    this.skipConstruct(true);
  }

  parseValue(keyword, startLine) {
    this.skipInlineSpace();
    const name = this.readIdentifier();
    if (!name) {
      this.warn(startLine, `expected a name after '${keyword}'; skipped`);
      this.skipConstruct(true);
      return;
    }
    this.scanValueSpan();
    if (isPublicName(name)) {
      this.warn(startLine, `value declaration '${name}' is not supported; skipped`);
    }
  }

  /** Consume a value declaration including multiline initializers. */
  scanValueSpan() {
    let paren = 0;
    let bracket = 0;
    let brace = 0;
    let lastSignificant = '';
    while (!this.eof()) {
      const c = this.peek();
      if (c === '"') { this.skipString(); lastSignificant = '"'; continue; }
      if (c === '/' && this.peek(1) === '/') { this.skipLineComment(); continue; }
      if (c === '/' && this.peek(1) === '*') { this.skipBlockComment(); continue; }
      if (c === '(') paren++;
      else if (c === ')') paren = Math.max(0, paren - 1);
      else if (c === '[') bracket++;
      else if (c === ']') bracket = Math.max(0, bracket - 1);
      else if (c === '{') brace++;
      else if (c === '}') brace = Math.max(0, brace - 1);
      if (c === '\n' && paren === 0 && bracket === 0 && brace === 0 && !VALUE_CONTINUATION.has(lastSignificant)) return;
      if (c !== ' ' && c !== '\t' && c !== '\r' && c !== '\n') lastSignificant = c;
      this.pos++;
    }
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function pushDoc(lines, doc) {
  if (!doc || doc.length === 0) return;
  if (!doc.some((l) => l.trim() !== '')) return;
  for (const l of doc) lines.push(l);
  lines.push('');
}

function renderMember(lines, member, level) {
  lines.push(`${'#'.repeat(level)} \`${member.name}\``, '');
  pushDoc(lines, member.doc);
  lines.push('```foundation', member.signature, '```', '');
}

function compareMembers(a, b) {
  return compareCodeUnits(a.name, b.name) || compareCodeUnits(a.file, b.file) || a.line - b.line;
}

function renderDecl(lines, decl, level) {
  lines.push(`${'#'.repeat(level)} \`${decl.name}\``, '');
  pushDoc(lines, decl.doc);
  const signature = decl.kind === 'function'
    ? decl.signature
    : `${decl.kind} ${decl.name}${decl.generics}`;
  lines.push('```foundation', signature, '```', '');
  if (decl.implements.length > 0) {
    lines.push(`Implements: ${decl.implements.map((r) => `\`${r}\``).join(', ')}.`, '');
  }
  if (decl.extends.length > 0) {
    lines.push(`Extends: ${decl.extends.map((r) => `\`${r}\``).join(', ')}.`, '');
  }
  if (decl.fields.length > 0) {
    lines.push(`${'#'.repeat(level + 1)} Fields`, '');
    for (const field of decl.fields) renderMember(lines, field, level + 2);
  }
  if (decl.methods.length > 0) {
    lines.push(`${'#'.repeat(level + 1)} Methods`, '');
    for (const method of [...decl.methods].sort(compareMembers)) renderMember(lines, method, level + 2);
  }
  if (decl.variants.length > 0) {
    lines.push(`${'#'.repeat(level + 1)} Variants`, '');
    for (const variant of decl.variants) renderMember(lines, variant, level + 2);
  }
}

const SECTIONS = [
  ['Types', 'struct'],
  ['Unions', 'union'],
  ['Contracts', 'contract'],
  ['Enums', 'enum'],
  ['Services', 'service'],
  ['Functions', 'function'],
];

function renderReference(groups, multi) {
  const lines = [];
  const base = multi ? 3 : 2;
  for (const [packageName, decls] of groups) {
    if (decls.length === 0) continue;
    if (multi) lines.push(`## Package \`${packageName}\``, '');
    for (const [title, kind] of SECTIONS) {
      const items = decls.filter((d) => d.kind === kind);
      if (items.length === 0) continue;
      items.sort(compareMembers);
      lines.push(`${'#'.repeat(base)} ${title}`, '');
      for (const decl of items) renderDecl(lines, decl, base + 1);
    }
  }
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Source tree walking
// ---------------------------------------------------------------------------

async function collectFnFiles(root) {
  const found = [];
  async function walk(dir, rel) {
    const entries = await readdir(dir, { withFileTypes: true });
    entries.sort((a, b) => compareCodeUnits(a.name, b.name));
    for (const entry of entries) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const childRel = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) await walk(join(dir, entry.name), childRel);
      else if (entry.isFile() && entry.name.endsWith('.fn')) found.push({ abs: join(dir, entry.name), rel: childRel });
    }
  }
  await walk(root, '');
  found.sort((a, b) => compareCodeUnits(a.rel, b.rel));
  return found;
}

// ---------------------------------------------------------------------------
// Public entry point
// ---------------------------------------------------------------------------

/**
 * Parse the public API of one Foundation package from its .fn sources.
 * @param {{ dir: string, name: string, version: string, source?: string }} pkg
 * @returns {Promise<{ body: string, declarations: number, files: number, warnings: string[] }>}
 */
export async function sourceReference(pkg) {
  const source = pkg.source ?? 'src';
  const root = join(pkg.dir, source);
  const warnings = [];

  let files;
  try {
    files = await collectFnFiles(root);
  } catch (error) {
    throw new Error(`fn-source-parser: cannot read the source directory of package '${pkg.name}': ${error.message}`);
  }

  const decls = [];
  const methodsBlocks = [];
  for (const file of files) {
    let text;
    try {
      text = await readFile(file.abs, 'utf8');
    } catch (error) {
      warnings.push(`${file.rel}: unreadable file skipped (${error.code ?? 'error'})`);
      continue;
    }
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    const parser = new FileParser(text, file.rel, warnings);
    parser.parseTopLevel();
    if (!parser.packageName) {
      warnings.push(`${file.rel}:1: no package statement; declarations grouped under '${pkg.name}'`);
    }
    const packageName = parser.packageName ?? pkg.name;
    for (const decl of parser.decls) decls.push({ ...decl, packageName });
    for (const block of parser.methodsBlocks) methodsBlocks.push({ ...block, packageName });
  }

  // Attach distributed methods blocks to their owner types.
  for (const block of methodsBlocks) {
    const owner = decls.find((d) => d.packageName === block.packageName
      && d.name === block.owner
      && d.kind !== 'function');
    if (owner) {
      for (const member of block.members) owner.methods.push(member);
    } else if (isPublicName(block.owner)) {
      warnings.push(`${block.file}:${block.line}: methods block for type '${block.owner}' which has no public declaration in this package; members skipped`);
    }
    // An internal (lowercase) owner is skipped silently per the case rule.
  }

  // Group by package statement, drop duplicates, warn about repeated members.
  // The same name may legitimately appear in different kinds (an enum and a
  // function can share a name), so duplicates are per kind.
  const byPackage = new Map();
  for (const decl of decls) {
    if (!byPackage.has(decl.packageName)) byPackage.set(decl.packageName, []);
    const group = byPackage.get(decl.packageName);
    const existing = group.find((d) => d.name === decl.name && d.kind === decl.kind);
    if (existing) {
      warnings.push(`${decl.file}:${decl.line}: duplicate declaration '${decl.name}' in package '${decl.packageName}' (first at ${existing.file}:${existing.line}); skipped`);
      continue;
    }
    group.push(decl);
  }
  for (const [packageName, group] of byPackage) {
    for (const decl of group) {
      // Fields, methods and variants may legitimately share a name across
      // kinds (a field Id and a method Id); only same-kind repeats warn.
      for (const members of [decl.fields, decl.methods, decl.variants]) {
        const seen = new Map();
        for (const member of members) {
          if (seen.has(member.name)) {
            warnings.push(`${member.file}:${member.line}: duplicate member '${member.name}' in '${decl.name}' of package '${packageName}' (first at ${seen.get(member.name)}); both kept`);
          } else {
            seen.set(member.name, `${member.file}:${member.line}`);
          }
        }
      }
    }
  }

  const groups = [...byPackage.entries()].sort((a, b) => compareCodeUnits(a[0], b[0]));
  const multi = groups.length > 1;
  if (multi) {
    warnings.push(`multiple package statements found (${groups.map(([name]) => `'${name}'`).join(', ')}); rendered one section per package`);
  }
  const declarations = groups.reduce((sum, [, group]) => sum + group.length, 0);
  const body = renderReference(groups, multi);
  if (declarations === 0) {
    warnings.push(`no public declarations found in package '${pkg.name}'`);
  }
  return { body, declarations, files: files.length, warnings };
}
