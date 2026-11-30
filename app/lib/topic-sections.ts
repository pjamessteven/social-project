/**
 * The /topics landing page's sections: a curated order through the wiki,
 * from the beliefs that lead into transition, through the medicine, doubt and
 * coming back, to healing, family and the wider picture. Section titles and
 * intros live in messages under `topicsPage.sections.<key>`.
 *
 * Entries are default-locale page paths. Missing or unpublished pages are
 * skipped, so a page can be listed before it exists. Each page appears at
 * most once. Sets of parallel pages (all surgeries, all hormones, all mental
 * health conditions) are listed together; long tails (individual lawsuits,
 * scandal countries, feminist waves, philosophies) are reached through their
 * hub page, which is listed instead. Every top-level topic should appear here:
 * the landing page has no other index.
 */
export const TOPIC_SECTIONS: { key: string; paths: string[] }[] = [
  {
    key: "start",
    paths: [
      "detransition",
      "detransition/rates-and-prevalence",
      "detransition/desistance",
      "detransition/retransition",
      "glossary",
    ],
  },
  {
    key: "believing",
    paths: [
      "gender-identity-beliefs/gender-as-explanatory-framework",
      "gender-identity-beliefs/gender-as-explanatory-framework/born-in-the-wrong-body",
      "gender-identity-beliefs/gender-as-explanatory-framework/egg-cracking",
      "gender-identity-beliefs/gender-dysphoria",
      "communities",
      "communities/social-contagion-peer-influence",
      "communities/social-contagion-peer-influence/platform-influence-tiktok-tumblr-youtube",
      "communities/social-contagion-peer-influence/rapid-onset-gender-dysphoria",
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
      "causes-and-correlates/pornography-and-sexualisation",
      "causes-and-correlates/mental-health",
      "causes-and-correlates/mental-health/body-dysmorphia-and-eating-disorders",
      "causes-and-correlates/mental-health/ocd",
      "causes-and-correlates/mental-health/adhd",
      "causes-and-correlates/mental-health/borderline-personality-and-identity-disturbance",
      "causes-and-correlates/mental-health/dissociation-and-depersonalisation",
    ],
  },
  {
    key: "social",
    paths: [
      "social-transition",
      "social-transition/young-children",
      "social-transition/schools-and-parents",
      "social-transition/names-and-pronouns",
      "social-transition/chest-binding",
      "social-transition/passing-and-stealth",
      "social-transition/pipeline",
    ],
  },
  {
    key: "hormones",
    paths: [
      "medical-transition",
      "medical-transition/hormones",
      "medical-transition/hormones/puberty-blockers",
      "medical-transition/hormones/testosterone-in-females",
      "medical-transition/hormones/estrogen-and-testosterone-blockers-in-males",
      "medical-transition/hormones/diy-hormones",
      "medical-transition/informed-consent-critique",
    ],
  },
  {
    key: "surgery",
    paths: [
      "medical-transition/surgery",
      "medical-transition/surgery/mastectomy",
      "medical-transition/surgery/hysterectomy",
      "medical-transition/surgery/phalloplasty",
      "medical-transition/surgery/metoidioplasty",
      "medical-transition/surgery/vaginoplasty",
      "medical-transition/surgery/orchiectomy",
      "medical-transition/surgery/facial-feminisation",
      "medical-transition/surgery/breast-augmentation",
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
      "reasons-for-detransition/changing-beliefs",
      "reasons-for-detransition/growing-older",
      "reasons-for-detransition/external-pressures",
    ],
  },
  {
    key: "comingBack",
    paths: [
      "detransition/processes",
      "medical-transition/hormones/testosterone-cessation",
      "medical-transition/hormones/estrogen-cessation",
      "detransition/processes/healthcare",
      "detransition/for-clinicians",
      "detransition/processes/social-and-practical-detransition",
      "detransition/processes/changing-legal-sex-back",
      "detransition/male-detransition",
    ],
  },
  {
    key: "whatRemains",
    paths: [
      "medical-transition/iatrogenic-harm",
      "detransition/processes/voice-hair-and-appearance",
      "medical-transition/iatrogenic-harm/fertility",
      "medical-transition/iatrogenic-harm/sexual-function",
      "medical-transition/iatrogenic-harm/bone-health",
      "medical-transition/iatrogenic-harm/cardiovascular-and-cancer-risk",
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
      "detransition/gender-exploratory-therapy",
      "gender-identity-beliefs/gender-stereotypes/gender-nonconformity-without-labels",
      "reasons-for-detransition/philosophical-frameworks",
      "reasons-for-detransition/religion-and-spirituality",
      "reasons-for-detransition/psychedelics",
      "detransition/support-and-resources",
    ],
  },
  {
    key: "family",
    paths: [
      "parents-and-families",
      "parents-and-families/when-a-child-says-they-are-trans",
      "parents-and-families/clinics-and-clinicians",
      "parents-and-families/supporting-a-detransitioning-child",
      "parents-and-families/parents-experiences",
      "parents-and-families/ambiguous-loss-and-grief",
      "parents-and-families/partners-and-spouses",
      "parents-and-families/siblings",
      "parents-and-families/children-of-transitioning-parents",
      "social-transition/teachers-and-school-staff",
      "parents-and-families/support-and-resources",
    ],
  },
  {
    key: "biggerPicture",
    paths: [
      "medical-transition/history",
      "medical-transition/dutch-protocol",
      "medical-transition/evidence-reviews",
      "medical-transition/evidence-reviews/reading-the-research",
      "medical-transition/suicide-and-transition",
      "medical-transition/policy-by-country",
      "medical-transition/scandals",
      "detransition/history-of-detransition",
    ],
  },
  {
    key: "media",
    paths: [
      "communities/media-coverage",
      "communities/backlash-against-detransitioners",
      "communities/cult-accusations",
      "communities/social-contagion-peer-influence/demographic-shift-trans-identification",
      "communities/rdetrans-vs-ractual-detrans",
      "communities/wikipedia",
    ],
  },
  {
    key: "lawAndRights",
    paths: [
      "detransition/lawsuits",
      "detransition/lawsuits/considering-legal-action",
      "gender-identity-beliefs/sex-vs-gender-in-law",
      "gender-identity-beliefs/sex-vs-gender-in-law/conversion-therapy-laws",
      "parents-and-families/custody-and-parental-rights",
    ],
  },
  {
    key: "ideas",
    paths: [
      "gender-identity-beliefs",
      "gender-identity-beliefs/gender-stereotypes",
      "gender-identity-beliefs/gender-stereotypes/non-binary-identities",
      "gender-identity-beliefs/gender-fluidity",
      "gender-identity-beliefs/blanchard-typology",
      "gender-identity-beliefs/intersex-and-dsds",
      "gender-identity-beliefs/third-gender-cultures",
      "gender-identity-beliefs/body-identity-analogies",
      "gender-identity-beliefs/gay-rights-movement-and-gender-identity",
      "feminism",
    ],
  },
];
