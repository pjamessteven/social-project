/**
 * The /topics landing page's sections: a curated order through the wiki,
 * from the beliefs that lead into transition, through doubt and coming back,
 * to healing, family and the wider picture. Section titles and intros live in
 * messages under `topicsPage.sections.<key>`.
 *
 * Entries are default-locale page paths. Missing or unpublished pages are
 * skipped, so a page can be listed before it exists. Every top-level topic
 * should appear here: the landing page has no other index (unlisted pages are
 * reached through their parent topic page or the search).
 */
export const TOPIC_SECTIONS: { key: string; paths: string[] }[] = [
  {
    key: "start",
    paths: ["detransition", "detransition/rates-and-prevalence", "glossary"],
  },
  {
    key: "believing",
    paths: [
      "communities",
      "gender-identity-beliefs/gender-as-explanatory-framework",
      "gender-identity-beliefs/gender-as-explanatory-framework/born-in-the-wrong-body",
      "gender-identity-beliefs/gender-as-explanatory-framework/egg-cracking",
      "gender-identity-beliefs/gender-dysphoria",
      "gender-identity-beliefs/gender-stereotypes",
      "communities/social-contagion-peer-influence",
      "communities/social-contagion-peer-influence/platform-influence-tiktok-tumblr-youtube",
      "communities/fandom-and-fan-fiction",
    ],
  },
  {
    key: "underneath",
    paths: [
      "causes-and-correlates",
      "causes-and-correlates/trauma",
      "causes-and-correlates/autism",
      "causes-and-correlates/internalised-prejudice/internalised-homophobia",
      "causes-and-correlates/internalised-prejudice/internalised-misogyny",
      "causes-and-correlates/internalised-prejudice/internalised-misandry",
      "causes-and-correlates/mental-health",
      "causes-and-correlates/mental-health/body-dysmorphia-and-eating-disorders",
      "causes-and-correlates/pornography-and-sexualisation",
    ],
  },
  {
    key: "transitioning",
    paths: [
      "social-transition",
      "medical-transition",
      "social-transition/pipeline",
      "social-transition/names-and-pronouns",
      "social-transition/chest-binding",
      "medical-transition/informed-consent-critique",
      "medical-transition/hormones/puberty-blockers",
      "medical-transition/hormones/testosterone-in-females",
      "medical-transition/hormones/estrogen-and-testosterone-blockers-in-males",
      "medical-transition/surgery",
      "medical-transition/surgery/mastectomy",
    ],
  },
  {
    key: "doubt",
    paths: [
      "reasons-for-detransition",
      "reasons-for-detransition/distress-persisted",
      "reasons-for-detransition/realisation-moments",
      "reasons-for-detransition/reframing-dysphoria",
      "reasons-for-detransition/health-complications",
      "reasons-for-detransition/sexuality-and-relationships",
      "reasons-for-detransition/wanting-children",
      "reasons-for-detransition/community-disillusionment",
    ],
  },
  {
    key: "comingBack",
    paths: [
      "detransition/processes",
      "medical-transition/hormones/testosterone-cessation",
      "medical-transition/hormones/estrogen-cessation",
      "detransition/processes/healthcare",
      "detransition/processes/social-and-practical-detransition",
      "detransition/processes/changing-legal-sex-back",
      "detransition/male-detransition",
    ],
  },
  {
    key: "whatRemains",
    paths: [
      "detransition/processes/voice-hair-and-appearance",
      "medical-transition/iatrogenic-harm/fertility",
      "medical-transition/iatrogenic-harm/sexual-function",
      "medical-transition/iatrogenic-harm/bone-health",
      "medical-transition/surgery/breast-reconstruction",
      "detransition/transition-regret",
    ],
  },
  {
    key: "healing",
    paths: [
      "detransition/healing-and-recovery",
      "detransition/healing-and-recovery/overcoming-dysphoria",
      "detransition/healing-and-recovery/crisis-and-suicidal-feelings",
      "detransition/processes/finding-a-therapist",
      "gender-identity-beliefs/gender-stereotypes/gender-nonconformity-without-labels",
      "reasons-for-detransition/philosophical-frameworks",
      "reasons-for-detransition/religion-and-spirituality",
      "detransition/support-and-resources",
    ],
  },
  {
    key: "family",
    paths: [
      "parents-and-families",
      "parents-and-families/when-a-child-says-they-are-trans",
      "parents-and-families/supporting-a-detransitioning-child",
      "parents-and-families/ambiguous-loss-and-grief",
      "parents-and-families/partners-and-spouses",
      "parents-and-families/siblings",
      "social-transition/teachers-and-school-staff",
    ],
  },
  {
    key: "biggerPicture",
    paths: [
      "medical-transition/history",
      "medical-transition/dutch-protocol",
      "medical-transition/evidence-reviews",
      "medical-transition/policy-by-country",
      "medical-transition/suicide-and-transition",
      "medical-transition/scandals",
      "detransition/history-of-detransition",
      "communities/media-coverage",
      "communities/backlash-against-detransitioners",
    ],
  },
  {
    key: "lawAndRights",
    paths: [
      "detransition/lawsuits",
      "detransition/lawsuits/considering-legal-action",
      "gender-identity-beliefs/sex-vs-gender-in-law",
      "gender-identity-beliefs/sex-vs-gender-in-law/conversion-therapy-laws",
    ],
  },
  {
    key: "ideas",
    paths: [
      "gender-identity-beliefs",
      "feminism",
      "gender-identity-beliefs/gay-rights-movement-and-gender-identity",
      "gender-identity-beliefs/gender-stereotypes/non-binary-identities",
      "gender-identity-beliefs/blanchard-typology",
      "gender-identity-beliefs/intersex-and-dsds",
      "gender-identity-beliefs/third-gender-cultures",
      "gender-identity-beliefs/body-identity-analogies",
    ],
  },
];
