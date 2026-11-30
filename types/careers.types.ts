export type CareersBenefitTone = "ink" | "sky" | "brand";

/** One card in the Careers "Support" row. */
export interface CareersBenefit {
  title: string;
  description: string;
  tone: CareersBenefitTone;
}

/** One open role. `tags` are shown as pills: team, location, hours. */
export interface CareersOpening {
  title: string;
  tags: string[];
  /** Where "Apply" goes. */
  href: string;
}
