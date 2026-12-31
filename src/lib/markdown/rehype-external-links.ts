import { defineHastPlugin } from 'satteri';
import { h, text } from './hast';

export default defineHastPlugin({
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      // 1. get the link's address
      const href = String(node.properties.href ?? '');
      // 2. if it isn't external, stop here
      const external = href.startsWith('http') && !href.startsWith('https://the13thgeek.com');
      if(!external || node.properties.target !== undefined) return;
      // 3. make it open in a new tab
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener');
      ctx.appendChild(node, h('span', { className: ['tg-sr'] }, [text(' (opens in a new tab)')]));
    },
  },
});