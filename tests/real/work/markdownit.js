import MarkdownIt from 'markdown-it'; const m = new MarkdownIt({ html: true, linkify: true, typographer: true }); export default () => hash(m.render(md));
