import { IntroWithSeeAlso } from "@/app/components/content/IntroWithSeeAlso";
import {
  type TopicSearchEntry,
  TopicsSearch,
} from "@/app/components/content/TopicsSearch";
import TopicSuggestForm from "@/app/components/TopicSuggestForm";
import { PAGE_TITLE } from "@/app/components/ui/typography";
import type { LocalizedTopicNode } from "@/app/lib/pages";
import { getLocalizedPageTree } from "@/app/lib/pages";
import { TOPIC_SECTIONS } from "@/app/lib/topic-sections";
import { buildLocalizedAlternates, safeJsonLd, SITE_URL } from "@/app/lib/seo";
import { getPathname } from "@/i18n/routing";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/**
 * Public /topics hub: lists every published wiki topic with its localized
 * summary, nested under its parent topic. Visible to all users.
 */
/**
 * Both intro paragraphs as one meta description: the first is only a short
 * scope line, too thin on its own for search results. CJK text joins
 * sentences without a space.
 */
function fullDescription(
  t: Awaited<ReturnType<typeof getTranslations<"topicsPage">>>,
  locale: string,
): string {
  const separator = /^(ja|zh)/.test(locale) ? "" : " ";
  return `${t("description")}${separator}${t("description2")}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "topicsPage" });
  const description = fullDescription(t, locale);

  return {
    title: `${t("title")} | detrans.ai`,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/topics`,
      languages: buildLocalizedAlternates("/topics"),
    },
    openGraph: {
      title: t("title"),
      description,
      url: `${SITE_URL}/${locale}/topics`,
      siteName: "detrans.ai",
      images: [`${SITE_URL}/x_card_lg.png`],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description,
    },
    robots: { index: true, follow: true },
  };
}

// Display order of the top-level hubs (cards and the full list), keyed by
// default-locale path: detransition itself first, then transition and
// identity, then wider context. Hubs not listed follow alphabetically.
const HUB_ORDER = [
  "detransition",
  "causes-and-correlates",
  "reasons-for-detransition",
  "gender-identity-beliefs",
  "social-transition",
  "medical-transition",
  "feminism",
  "communities",
  "parents-and-families",
];

function hubRank(path: string): number {
  const index = HUB_ORDER.indexOf(path);
  return index === -1 ? HUB_ORDER.length : index;
}

// Every topic in reading order, with its ancestors' titles, for the search.
function flattenTree(
  tree: LocalizedTopicNode[],
  locale: string,
  trail: string[] = [],
): TopicSearchEntry[] {
  return tree.flatMap((node) => [
    {
      href: `/${locale}/topics/${node.localizedPath}`,
      title: node.title,
      summary: node.summary ?? null,
      trail,
    },
    ...flattenTree(node.children, locale, [...trail, node.title]),
  ]);
}

/**
 * The landing page's curated sections (see TOPIC_SECTIONS): each a heading,
 * a one-line intro and its pages in reading order.
 */
function TopicSections({
  tree,
  locale,
  t,
}: {
  tree: LocalizedTopicNode[];
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations<"topicsPage">>>;
}) {
  const byPath = new Map<string, LocalizedTopicNode>();
  const collect = (nodes: LocalizedTopicNode[]) => {
    for (const node of nodes) {
      byPath.set(node.path, node);
      collect(node.children);
    }
  };
  collect(tree);

  return (
    <div className="not-prose mt-10 space-y-10">
      {TOPIC_SECTIONS.map((section) => {
        const nodes = section.paths
          .map((path) => byPath.get(path))
          .filter((node): node is LocalizedTopicNode => Boolean(node));
        if (!nodes.length) return null;
        return (
          <section key={section.key} aria-labelledby={`section-${section.key}`}>
            <h2
              id={`section-${section.key}`}
              className="text-foreground text-2xl leading-tight font-bold"
            >
              {t(`sections.${section.key}.title`)}
            </h2>
            <p className="text-muted-foreground mt-1 text-base">
              {t(`sections.${section.key}.intro`)}
            </p>
            <ul className="border-border mt-3 max-w-3xl space-y-3 border-t pt-4">
              {nodes.map((node) => (
                <li key={node.path}>
                  <a
                    href={`/${locale}/topics/${node.localizedPath}`}
                    className="group block"
                    title={node.summary ?? undefined}
                  >
                    <span className="block text-base leading-snug font-semibold decoration-1 underline-offset-4 group-hover:underline">
                      {node.title}
                    </span>
                    {node.summary && (
                      <p className="text-muted-foreground mt-0.5 text-sm leading-relaxed">
                        {node.summary}
                      </p>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default async function TopicsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "topicsPage" });
  // The tree arrives sorted by path; the sort is stable, so unlisted hubs
  // keep that order after the listed ones.
  const tree = (await getLocalizedPageTree(locale)).sort(
    (a, b) => hubRank(a.path) - hubRank(b.path),
  );
  // "See also" labels are the target pages' own (already translated) titles.
  const tStats = await getTranslations({ locale, namespace: "statsPage" });
  const tStudies = await getTranslations({ locale, namespace: "studiesPage" });
  const tStories = await getTranslations({ locale, namespace: "storiesPage" });
  const seeAlso = [
    { label: tStats("title"), href: getPathname({ href: "/stats", locale }) },
    {
      label: tStudies("title"),
      href: getPathname({ href: "/studies", locale }),
    },
    {
      label: tStories("title"),
      href: getPathname({ href: "/stories", locale }),
    },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("title"),
    description: fullDescription(t, locale),
    url: `${SITE_URL}/${locale}/topics`,
    inLanguage: locale,
    hasPart: tree.map((node) => ({
      "@type": "Article",
      name: node.title,
      description: node.summary ?? undefined,
      url: `${SITE_URL}/${locale}/topics/${node.localizedPath}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(collectionJsonLd) }}
      />
      {/* Wider than the 48rem app column from lg: a viewport-relative width
          centred by the flex parent, so it never overflows the viewport. */}
      <div className="lg:flex lg:justify-center">
        <div className="prose dark:prose-invert pb-10 lg:w-[min(70rem,calc(100vw_-_3rem))] lg:max-w-none lg:shrink-0 lg:pt-8">
          <header>
            <h1 className={PAGE_TITLE}>{t("title")}</h1>
            <IntroWithSeeAlso
              className="mt-2 mb-1"
              title={tStories("seeAlso.title")}
              links={seeAlso}
            >
              {/* Same paragraph styling as the studies hub intro. */}
              <p className="text-muted-foreground text-base leading-relaxed">
                {t("intro")}
              </p>
              {/* Under the description, beside the See also links, so the
                taller link column doesn't leave a gap above it. The form's
                own bottom margin is dropped: the intro spaces itself. */}
              <div className="mt-4 *:mb-0">
                <TopicSuggestForm />
              </div>
            </IntroWithSeeAlso>
          </header>
          {tree.length === 0 ? (
            <p className="text-muted-foreground">{t("empty")}</p>
          ) : (
            <TopicsSearch entries={flattenTree(tree, locale)}>
              <TopicSections tree={tree} locale={locale} t={t} />
            </TopicsSearch>
          )}
        </div>
      </div>
    </>
  );
}
