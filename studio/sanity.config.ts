import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { zhHansLocale } from '@sanity/locale-zh-hans';
import { article, articleTemplates } from './schema/article';
import { author } from './schema/author';
import ArticlePreview from './ArticlePreview';
import { editorialStructure } from './structure';

export default defineConfig({
  name: 'harmony-notes',
  title: '和养笔记 · 内容管理',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'placeholder',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    zhHansLocale(),
    structureTool({
      structure: editorialStructure,
      defaultDocumentNode: (S, context) => context.schemaType === 'article'
        ? S.document().views([S.view.form().id('editor').title('编辑文章'), S.view.component(ArticlePreview).id('preview').title('预览草稿')])
        : S.document().views([S.view.form()]),
    }),
  ],
  schema: {
    types: [article, author],
    templates: (templates) => [
      ...templates.filter(template => template.id !== 'article'),
      ...articleTemplates,
    ],
  },
  document: {
    newDocumentOptions: (options) => options.filter(option => option.templateId !== 'author'),
    actions: (actions, context) => context.schemaType === 'author' ? actions.filter(action => action.action !== 'delete' && action.action !== 'duplicate') : actions,
  },
});
