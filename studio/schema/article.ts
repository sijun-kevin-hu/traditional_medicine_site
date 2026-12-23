import { defineArrayMember, defineField, defineType } from 'sanity';

export const articleTemplates = [
  { id: 'article-zh', title: '新建中文文章', schemaType: 'article', value: { lang: 'zh' } },
  { id: 'article-en', title: '新建英文文章', schemaType: 'article', value: { lang: 'en' } },
];

export const article = defineType({
  name: 'article',
  title: '文章',
  type: 'document',
  fields: [
    defineField({ name: 'lang', title: '语言', type: 'string', initialValue: 'zh',
      options: { list: [{ title: '简体中文', value: 'zh' }, { title: 'English', value: 'en' }], layout: 'radio' },
      validation: rule => rule.required() }),
    defineField({ name: 'title', title: '文章标题', type: 'string', validation: rule => rule.required().max(100) }),
    defineField({ name: 'slug', title: '文章网址', description: '填写英文短词，用连字符连接。两种语言可以使用同一个网址标识。', type: 'slug',
      options: {
        isUnique: async (slug, context) => {
          const id = context.document?._id?.replace(/^drafts\./, '') || '';
          const client = context.getClient({ apiVersion: '2025-02-19' }).withConfig({ perspective: 'raw', useCdn: false });
          return client.fetch<boolean>('!defined(*[_type == "article" && lang == $lang && slug.current == $slug && !(_id in [$id, $draftId])][0]._id)', {
            lang: context.document?.lang, slug, id, draftId: `drafts.${id}`,
          });
        },
      },
      validation: rule => rule.required().custom(value => value?.current && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) ? true : '请使用小写英文字母、数字和连字符') }),
    defineField({ name: 'translationKey', title: '翻译对应编号', description: '中英文版本使用相同编号（例如 reading-tradition）。没有翻译时也请填写。', type: 'string', validation: rule => rule.required().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).custom(async (key, context) => {
        if (!key || !context.document?.lang) return true;
        const id = context.document._id.replace(/^drafts\./, '');
        const client = context.getClient({ apiVersion: '2025-02-19' }).withConfig({ perspective: 'raw', useCdn: false });
        const unique = await client.fetch<boolean>('!defined(*[_type == "article" && lang == $lang && translationKey == $key && !(_id in [$id, $draftId])][0]._id)', {
          lang: context.document.lang, key, id, draftId: `drafts.${id}`,
        });
        return unique || '此语言已有使用该编号的文章';
      }) }),
    defineField({ name: 'category', title: '文章分类', type: 'string',
      options: { list: [{ title: '中医文化 / TCM & culture', value: 'foundations' }, { title: '生活随笔 / Everyday living', value: 'living' }, { title: '读书笔记 / Reading notes', value: 'reading' }] },
      validation: rule => rule.required() }),
    defineField({ name: 'summary', title: '文章摘要', description: '简要介绍文章内容，读者会在首页和搜索结果看到。', type: 'text', rows: 3, validation: rule => rule.required().max(300) }),
    defineField({ name: 'cover', title: '封面图片', type: 'image', options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: '图片说明（无障碍）', type: 'string', validation: rule => rule.required() })] }),
    defineField({ name: 'body', title: '文章正文', type: 'array',
      of: [
        defineArrayMember({ type: 'block', styles: [{ title: '正文', value: 'normal' }, { title: '二级标题', value: 'h2' }, { title: '三级标题', value: 'h3' }, { title: '引用', value: 'blockquote' }],
          lists: [{ title: '项目列表', value: 'bullet' }, { title: '编号列表', value: 'number' }] }),
        defineArrayMember({ type: 'image', title: '图片', options: { hotspot: true }, fields: [
          defineField({ name: 'alt', title: '图片说明（无障碍）', type: 'string', validation: rule => rule.required() }),
          defineField({ name: 'caption', title: '图注', type: 'string' }),
        ] })
      ], validation: rule => rule.required().min(1) }),
    defineField({ name: 'references', title: '参考资料', description: '添加资料名称和链接，发布前请核对。', type: 'array',
      of: [defineArrayMember({ type: 'object', name: 'articleReference', title: '参考资料', fields: [
        defineField({ name: 'title', title: '资料名称', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'url', title: '资料链接', type: 'url', validation: rule => rule.uri({ scheme: ['http', 'https'] }) })
      ] })] }),
    defineField({ name: 'publishedAt', title: '发布日期', type: 'datetime', initialValue: () => new Date().toISOString(), validation: rule => rule.required() }),
    defineField({ name: 'featured', title: '首页精选', description: '开启后，最新的精选文章会显示在首页。', type: 'boolean', initialValue: false }),
  ],
  preview: { select: { title: 'title', subtitle: 'lang', media: 'cover' }, prepare: ({ title, subtitle, media }) => ({ title: title || '未命名文章', subtitle: subtitle === 'en' ? 'English' : '简体中文', media }) },
});
