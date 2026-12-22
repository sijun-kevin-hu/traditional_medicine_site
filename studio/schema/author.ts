import { defineField, defineType } from 'sanity';

export const author = defineType({
  name: 'author',
  title: '作者介绍',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: '作者姓名', type: 'object', fields: [
      defineField({ name: 'zh', title: '中文', type: 'string' }),
      defineField({ name: 'en', title: 'English', type: 'string' }),
    ] }),
    defineField({ name: 'biography', title: '作者简介', type: 'object', fields: [
      defineField({ name: 'zh', title: '中文', type: 'text', rows: 6 }),
      defineField({ name: 'en', title: 'English', type: 'text', rows: 6 }),
    ] }),
    defineField({ name: 'portrait', title: '作者照片', type: 'image', options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: '图片说明', type: 'string', validation: rule => rule.required() })] }),
  ],
});
