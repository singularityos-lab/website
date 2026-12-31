const foundationGrammar = {
  name: 'foundation',
  scopeName: 'source.foundation',
  patterns: [
    { include: '#comments' },
    { include: '#strings' },
    { include: '#attributes' },
    { include: '#keywords' },
    { include: '#types' },
    { include: '#functions' },
    { include: '#numbers' },
  ],
  repository: {
    comments: {
      patterns: [
        { name: 'comment.line.double-slash.foundation', match: '//.*$' },
      ],
    },
    strings: {
      name: 'string.quoted.double.foundation',
      begin: '"',
      end: '"',
      patterns: [
        { name: 'constant.character.escape.foundation', match: '\\\\.' },
      ],
    },
    attributes: {
      name: 'meta.attribute.foundation',
      match: '@[A-Za-z_][A-Za-z0-9_.]*',
    },
    keywords: {
      name: 'keyword.control.foundation',
      match: '\\b(?:package|import|fn|task|ctor|action|struct|contract|enum|union|service|methods|extern|export|const|var|if|else|while|for|match|return|capture|discard|unsafe|own|as|extends|implements|true|false|null)\\b',
    },
    types: {
      name: 'entity.name.type.foundation',
      match: '\\b[A-Z][A-Za-z0-9_]*\\b',
    },
    functions: {
      name: 'entity.name.function.foundation',
      match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*\\()',
    },
    numbers: {
      name: 'constant.numeric.foundation',
      match: '\\b[0-9]+(?:\\.[0-9]+)?\\b',
    },
  },
};

export default foundationGrammar;
