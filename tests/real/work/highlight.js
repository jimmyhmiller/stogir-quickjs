import h from 'highlight.js'; export default () => hash(h.highlight(jsx, { language: 'javascript' }).value + h.highlight(css, { language: 'css' }).value);
