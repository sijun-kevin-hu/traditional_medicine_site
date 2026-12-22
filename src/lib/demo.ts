import type { Article, BodyBlock } from './content';
import type { Language } from './i18n';

const paragraph = (text: string, style = 'normal'): BodyBlock => ({
  _type: 'block', style, children: [{ _type: 'span', text }]
});

const samples = [
  {
    key: 'reading-tradition', category: 'foundations', cover: '/images/editorial.webp', featured: true,
    zh: { title: '从阅读开始，认识中医文化', summary: '每一种传统都有自己的语言。让我们从词语、历史与阅读出发，慢慢认识中医文化。', alt: '书册、青瓷与植物的静物',
      body: [paragraph('阅读是一种慢下来的方式。面对陌生的术语，不妨先了解它们出现的时代、语境和所承载的文化意义。'), paragraph('如何开始', 'h2'), paragraph('带着问题阅读，记录原文与出处，也记下自己仍然不理解的地方。这份笔记希望成为交流和学习的起点。')] },
    en: { title: 'Reading our way into the world of TCM', summary: 'Every tradition has its own language. A place to begin with words, history and the quiet practice of reading.', alt: 'A notebook, jade ceramic and botanical stems',
      body: [paragraph('Reading is a way of slowing down. When we encounter unfamiliar terms, it helps to learn about their historical context and the cultural meanings they carry.'), paragraph('A place to begin', 'h2'), paragraph('Read with questions, record the original words and their sources, and make note of the things you do not yet understand. This journal is a starting point for conversation and learning.')] },
  },
  {
    key: 'seasonal-notes', category: 'living', cover: '/images/botanical.webp', featured: false,
    zh: { title: '在四季里，记录生活', summary: '以一份简单的季节笔记，留意日常生活中的变化、感受与细节。', alt: '自然光下的植物与纸张',
      body: [paragraph('季节的变化常常体现在很小的细节里，例如窗边的光线、庭院中的植物，以及日常景象。'), paragraph('记录它们', 'h2'), paragraph('写下一天中值得记住的一个瞬间。这样的记录可以是文字，也可以是一张照片。')] },
    en: { title: 'Keeping a diary of the seasons', summary: 'A simple seasonal notebook for noticing the little changes and details that shape ordinary days.', alt: 'Botanical stems and paper in natural light',
      body: [paragraph('The changing seasons often reveal themselves in small details: the light near a window, the plants in a garden and the familiar scenes of everyday life.'), paragraph('Making a record', 'h2'), paragraph('Write down one moment from a day that you would like to remember. The record could be a few words or a photograph.')] },
  },
  {
    key: 'reading-notebook', category: 'reading', cover: '/images/notebook.webp', featured: false,
    zh: { title: '一本笔记，很多问题', summary: '整理阅读心得的方法，从记录出处到提出自己的问题。', alt: '纸质笔记本与茶具',
      body: [paragraph('一份阅读笔记可以由三部分组成：原文、自己的理解，以及需要进一步寻找答案的问题。'), paragraph('保留原文的出处，有助于日后重新阅读和核对。')] },
    en: { title: 'One notebook, many questions', summary: 'A way to organize what you read, keep track of sources and make room for questions of your own.', alt: 'A paper notebook and tea cup',
      body: [paragraph('A reading note might contain three things: a short passage, your understanding of it, and a question you want to explore further.'), paragraph('Recording the source of a passage makes it easier to return to the text later and check your understanding.')] },
  },
] as const;

export const demoArticles: Article[] = samples.flatMap((sample, index) => (['zh', 'en'] as Language[]).map(lang => ({
  _id: `demo-${sample.key}-${lang}`, lang, slug: sample.key, translationKey: sample.key,
  category: sample.category, featured: sample.featured, publishedAt: `2026-12-${String(20 - index * 3).padStart(2, '0')}`,
  title: sample[lang].title, summary: sample[lang].summary, cover: { url: sample.cover, alt: sample[lang].alt },
  body: [...sample[lang].body], demo: true,
})));
