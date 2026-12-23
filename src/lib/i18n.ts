export const languages = ['zh', 'en'] as const;
export type Language = (typeof languages)[number];

export const categories = {
  foundations: { zh: '中医文化', en: 'TCM & culture' },
  living: { zh: '生活随笔', en: 'Everyday living' },
  reading: { zh: '读书笔记', en: 'Reading notes' },
} as const;
export type Category = keyof typeof categories;

export const copy = {
  zh: {
    name: '和养笔记', englishName: 'Harmony Notes', home: '首页', articles: '文章', about: '关于作者',
    subscribe: '订阅', menu: '菜单', skip: '跳至正文', journal: '一份关于中医与生活的笔记',
    heroTitle: '在传统中，\n寻找生活的智慧。', heroIntro: '以文字记录对中医文化的理解、阅读与思考，让古老的智慧与当代生活相遇。',
    explore: '探索文章', featured: '精选文章', recent: '最新笔记', allArticles: '查看全部文章',
    browseTopics: '按主题浏览', minutesRead: '分钟阅读', viewTopic: '查看主题文章',
    libraryTitle: '文章集', libraryIntro: '从中医文化到生活随笔，探索感兴趣的话题。', all: '全部',
    search: '搜索文章', searchPlaceholder: '按标题或关键词搜索…', noResults: '没有找到匹配的文章，请试试其他关键词。',
    empty: '文章正在准备中，欢迎之后再来。', read: '阅读全文', back: '返回文章集', related: '相关文章',
    references: '参考资料', share: '分享', copyLink: '复制链接', copied: '链接已复制', copyFailed: '请从地址栏复制链接。',
    newsletterTitle: '把阅读留在日常。', newsletterText: '订阅我们的邮件笔记，收到新文章与阅读分享。',
    email: '电子邮箱', emailPlaceholder: '你的电子邮箱', consent: '我同意接收文章更新邮件，可随时退订。',
    success: '感谢订阅！', unavailable: '邮件订阅暂时不可用，请稍后再试。', invalid: '请填写有效的邮箱并确认订阅意愿。',
    sending: '提交中…', aboutTitle: '关于作者', aboutIntro: '用文字记录阅读中的发现，分享对中医文化的思考。',
    authorPending: '作者介绍将于正式发布前完善。', disclaimerTitle: '温馨提示',
    disclaimer: '本站内容仅供文化交流与健康教育参考，不能替代专业医疗诊断或治疗。有关个人健康的问题，请咨询合格的医疗专业人员。',
    demo: '示例内容 · 待作者审阅', footer: '探索传统，记录生活。', alternate: 'English',
    translationUnavailable: '英文版本尚未发布', privacy: '隐私说明', privacyTitle: '隐私说明',
    privacyText: '订阅时，我们会使用你提供的电子邮箱发送文章更新，并通过 Resend 管理邮件订阅。你可以使用每封邮件中的退订链接停止接收。',
    notFound: '页面未找到', returnHome: '返回首页',
  },
  en: {
    name: 'Harmony Notes', englishName: '和养笔记', home: 'Home', articles: 'Articles', about: 'About',
    subscribe: 'Subscribe', menu: 'Menu', skip: 'Skip to content', journal: 'A journal of Chinese medicine & everyday life',
    heroTitle: 'Ancient wisdom,\na quieter way to live.', heroIntro: 'Thoughtful notes on Traditional Chinese Medicine, its cultural roots, and the art of paying attention to everyday life.',
    explore: 'Explore articles', featured: 'Featured article', recent: 'Latest notes', allArticles: 'View all articles',
    browseTopics: 'Browse by topic', minutesRead: 'min read', viewTopic: 'View topic',
    libraryTitle: 'The journal', libraryIntro: 'Explore notes on TCM culture, everyday life, and the books that bring them together.', all: 'All topics',
    search: 'Search articles', searchPlaceholder: 'Search by title or keyword…', noResults: 'No matching articles. Try another keyword or topic.',
    empty: 'Articles are being prepared. Please check back soon.', read: 'Read article', back: 'Back to articles', related: 'Related articles',
    references: 'References', share: 'Share', copyLink: 'Copy link', copied: 'Link copied', copyFailed: 'Copy the link from your browser’s address bar.',
    newsletterTitle: 'A little wisdom in your inbox.', newsletterText: 'Receive new articles and reading notes by email.',
    email: 'Email address', emailPlaceholder: 'Your email address', consent: 'I agree to receive article updates by email. Unsubscribe at any time.',
    success: 'Thank you for subscribing!', unavailable: 'Subscriptions are temporarily unavailable. Please try again later.',
    invalid: 'Enter a valid email address and confirm your consent.', sending: 'Submitting…', aboutTitle: 'About the author',
    aboutIntro: 'A space to share observations from reading and curiosity about Traditional Chinese Medicine.',
    authorPending: 'The author biography will be completed before launch.', disclaimerTitle: 'Medical disclaimer',
    disclaimer: 'Content is for cultural and educational purposes only and cannot replace professional medical diagnosis or treatment. Consult a qualified healthcare professional about personal health concerns.',
    demo: 'Sample content · pending author review', footer: 'Exploring tradition, observing life.', alternate: '简体中文',
    translationUnavailable: 'Chinese translation is not published yet', privacy: 'Privacy', privacyTitle: 'Privacy notice',
    privacyText: 'When you subscribe, we use the email address you provide to send article updates and manage subscriptions through Resend. You can unsubscribe using the link in any newsletter.',
    notFound: 'Page not found', returnHome: 'Return home',
  }
} as const;

export const otherLanguage = (lang: Language): Language => lang === 'zh' ? 'en' : 'zh';
export const languageTag = (lang: Language) => lang === 'zh' ? 'zh-Hans' : 'en';
export const formatDate = (date: string, lang: Language) => new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(date));
