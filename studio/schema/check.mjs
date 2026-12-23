import assert from 'node:assert/strict';
import { createSchema } from 'sanity';
import { createStructureBuilder } from 'sanity/structure';
import { article, articleTemplates } from './article.ts';
import { author } from './author.ts';
import { editorialStructure } from '../structure.ts';

const types = [article, author];
const schema = createSchema({ name: 'harmony-notes', types });
const missingTypes = types.filter(type => !schema.getTypeNames().includes(type.name));

if (missingTypes.length) {
  console.error('Sanity schema validation failed:', schema._validation);
  process.exitCode = 1;
} else {
  console.log('Sanity article and author schemas validated.');

  const S = createStructureBuilder({
    source: {
      schema,
      templates: articleTemplates,
      document: { resolveNewDocumentOptions: () => [] },
      i18n: { t: key => key },
    },
    perspectiveStack: ['drafts'],
  });
  const root = editorialStructure(S).serialize();
  assert.equal(root.id, 'content');
  assert.deepEqual(root.items.map(item => item.id), ['article', 'articles-zh', 'articles-en', 'author-profile']);

  const panes = root.items.map(item => {
    const child = typeof item.child === 'function' ? item.child(item.id, { parent: root }) : item.child;
    return typeof child.serialize === 'function' ? child.serialize() : child;
  });
  assert.deepEqual(panes.map(pane => pane.id), ['article', 'article-list-zh', 'article-list-en', 'author-editor']);
  assert.equal(panes[1].options.params.lang, 'zh');
  assert.equal(panes[2].options.params.lang, 'en');
  assert.equal(panes[1].initialValueTemplates[0].templateId, 'article-zh');
  assert.equal(panes[2].initialValueTemplates[0].templateId, 'article-en');
  assert.equal(panes[3].options.id, 'author');
  console.log('Sanity navigation and language-specific article templates validated.');
}
