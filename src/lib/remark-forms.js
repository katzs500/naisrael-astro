import { renderFormSpec } from './forms.js';

/** Markdown plugin: replaces ```form blocks with real HTML forms. */
export default function remarkForms() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === 'code' && child.lang === 'form') {
          return { type: 'html', value: renderFormSpec(child.value) };
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
