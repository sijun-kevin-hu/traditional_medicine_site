import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { zhHansLocale } from '@sanity/locale-zh-hans';
import { article } from './schema/article';
import { author } from './schema/author';
import ArticlePreview from './ArticlePreview';

export default defineConfig({
  name: 'harmony-notes',
  title: '和养笔记 · 内容管理',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'placeholder',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    zhHansLocale(),
    structureTool({
      structure: S => S.list().title('内容管理').items([
        S.documentTypeListItem('article').title('全部文章'),
        S.listItem().title('中文文章').child(S.documentList().title('中文文章').filter('_type == "article" && lang == "zh"').initialValueTemplates([S.initialValueTemplateItem("article-zh")])),
        S.listItem().title('英文文章').child(S.documentList().title('英文文章').filter('_type == "article" && lang == "en"').initialValueTemplates([S.initialValueTemplateItem("article-en")])),
        S.listItem().title('作者介绍').child(S.document().schemaType('author').documentId('author')),
      ]),
      defaultDocumentNode: (S, context) => context.schemaType === 'article'
        ? S.document().views([S.view.form().title('编辑文章'), S.view.component(ArticlePreview).title('预览草稿')])
        : S.document().views([S.view.form()]),
    }),
  ],
  schema: {
    types: [article, author],
    templates: (templates) => [
      ...templates.filter(template => template.id !== 'article'),
      { id: 'article-zh', title: '新建中文文章', schemaType: 'article', value: { lang: 'zh' } },
      { id: 'article-en', title: 'New English article', schemaType: 'article', value: { lang: 'en' } },
    ],
  },
  document: {
    newDocumentOptions: (options) => options.filter(option => option.templateId !== 'author'),
    actions: (actions, context) => context.schemaType === 'author' ? actions.filter(action => action.action !== 'delete' && action.action !== 'duplicate') : actions,
  },
});
