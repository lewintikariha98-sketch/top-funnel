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
};
