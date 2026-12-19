import type { ComponentType } from "react";
import AbTest from "./AbTest";
import AdMetrics from "./AdMetrics";
import CampaignBrief from "./CampaignBrief";
import CaptionFormatter from "./CaptionFormatter";
import EmailSubject from "./EmailSubject";
import FunnelCalculator from "./FunnelCalculator";
import RoasBreakEven from "./RoasBreakEven";
import SerpPreview from "./SerpPreview";
import SocialPostChecker from "./SocialPostChecker";
import UtmBuilder from "./UtmBuilder";
import BudgetPlanner from "./BudgetPlanner";
import CacLtv from "./CacLtv";
import ContentCalendar from "./ContentCalendar";
import DiscountMargin from "./DiscountMargin";
import EngagementRate from "./EngagementRate";
import FaqSchema from "./FaqSchema";
import HeadlineChecker from "./HeadlineChecker";
import MetaTags from "./MetaTags";
import NpsCalculator from "./NpsCalculator";
import SampleSize from "./SampleSize";
import WhatsAppLink from "./WhatsAppLink";
import WordCounter from "./WordCounter";

/** Which client widget each tool page renders, keyed by slug from lib/tools.ts. */
export const WIDGETS: Record<string, ComponentType> = {
  "utm-builder": UtmBuilder,
  "ad-metrics-calculator": AdMetrics,
  "roas-break-even": RoasBreakEven,
  "serp-preview": SerpPreview,
  "social-post-checker": SocialPostChecker,
  "ab-test-significance": AbTest,
  "email-subject-tester": EmailSubject,
  "hashtag-and-caption-formatter": CaptionFormatter,
  "funnel-calculator": FunnelCalculator,
  "campaign-brief-generator": CampaignBrief,
  "cac-ltv-calculator": CacLtv,
  "marketing-budget-planner": BudgetPlanner,
  "engagement-rate-calculator": EngagementRate,
  "whatsapp-link-generator": WhatsAppLink,
  "meta-tag-generator": MetaTags,
  "faq-schema-generator": FaqSchema,
  "word-counter-readability": WordCounter,
  "headline-hook-checker": HeadlineChecker,
  "content-calendar-generator": ContentCalendar,
  "discount-margin-calculator": DiscountMargin,
  "nps-calculator": NpsCalculator,
  "survey-sample-size-calculator": SampleSize,
};
