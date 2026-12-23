import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPluginEntry = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

/**
 * Sätteri hast plugin that adds `class="sign-off"` to a blog post's last
 * paragraph when it starts with a tilde, as in "~ Bownt".
 */
export const signOffPlugin: HastPluginEntry = ({ fileURL }) => {
  if (!fileURL?.pathname.includes('/content/blog/')) return null;

  return {
    name: 'sign-off',
    element: {
      filter: ['p'],
      visit(node, ctx) {
        const parent = ctx.parent(node);
        const index = ctx.indexOf(node);
        if (parent?.type !== 'root' || index === undefined) return;
        if (parent.children.slice(index + 1).some((child) => child.type === 'element')) return;

        const first = node.children[0];
        if (first?.type === 'text' && /^~\s/.test(first.value)) {
          ctx.setProperty(node, 'className', ['sign-off']);
        }
      },
    },
  };
};
