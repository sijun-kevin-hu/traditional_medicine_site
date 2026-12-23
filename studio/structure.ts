import type { StructureBuilder } from 'sanity/structure';

export function editorialStructure(S: StructureBuilder) {
  const articlesByLanguage = (lang: 'zh' | 'en', title: string) =>
    S.listItem().id(`articles-${lang}`).title(title).child(
      S.documentList()
        .id(`article-list-${lang}`)
        .title(title)
        .schemaType('article')
        .apiVersion('2025-02-19')
        .filter('_type == "article" && lang == $lang')
        .params({ lang })
        .initialValueTemplates([S.initialValueTemplateItem(`article-${lang}`)])
    );

  return S.list().id('content').title('内容管理').items([
    S.documentTypeListItem('article').title('全部文章'),
    articlesByLanguage('zh', '中文文章'),
    articlesByLanguage('en', '英文文章'),
    S.listItem().id('author-profile').title('作者介绍').child(
      S.document().id('author-editor').schemaType('author').documentId('author')
    ),
  ]);
}
