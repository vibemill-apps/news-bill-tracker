export interface ArticleSection {
  type: 'paragraph' | 'pullquote' | 'stat' | 'image';
  content: string;
  attribution?: string;
  caption?: string;
  statValue?: string;
  statLabel?: string;
}

export interface Article {
  headline: string;
  subhead: string;
  byline: string;
  date: string;
  sections: ArticleSection[];
  sourceUrl: string;
}

export const article: Article = {
  headline: "Senate passes $70 billion immigration enforcement bill after overnight vote",
  subhead: "The legislation funds ICE and Border Patrol through the end of Trump's term. Plus, Jill Biden opens up about 2024 in a new memoir and NPR interview.",
  byline: "Tracker Bureau",
  date: "June 5, 2026",
  sections: [
    {
      type: 'paragraph',
      content: "The Senate passed a sweeping $70 billion immigration enforcement funding bill early Friday morning after an 18-hour overnight session. The legislation, which funds Immigration and Customs Enforcement and Border Patrol for the next three years, cleared the chamber by a 52-47 vote just before 5 a.m. The bill now heads to President Trump's desk."
    },
    {
      type: 'stat',
      content: "",
      statValue: "$70B",
      statLabel: "Total enforcement funding over 3 years"
    },
    {
      type: 'paragraph',
      content: "Republicans defeated multiple attempts by both Democratic and Republican senators to add language that would permanently restrict the administration's ability to use a contentious $1.776 billion settlement fund. That fund had threatened to derail the legislation in recent weeks, drawing fierce backlash from across the aisle."
    },
    {
      type: 'pullquote',
      content: "This bill represents a major investment in border security, but it also gives the executive branch broad discretion over enforcement priorities.",
      attribution: "a senior researcher at the Migration Policy Institute"
    },
    {
      type: 'paragraph',
      content: "The bill's passage comes after weeks of delays and procedural wrangling. Lawmakers had been deadlocked over the settlement fund provision, which opponents argued would give the administration unchecked power to settle claims without congressional oversight. The final package excludes any permanent restrictions, a victory for the White House."
    },
    {
      type: 'image',
      content: "",
      caption: "The Senate floor during the overnight debate. The final vote came just before 5 a.m. after 18 hours of deliberation."
    },
    {
      type: 'paragraph',
      content: "Separately, former first lady Jill Biden is making headlines with the release of her memoir <em>View from the East Wing</em> and a candid interview with NPR's <em>Newsmakers</em>. She discussed her husband's 2024 campaign, the debate performance that led to President Biden ending his reelection bid, and her fears during the campaign."
    },
    {
      type: 'pullquote',
      content: "I feared my husband had a stroke during that debate. It was terrifying. But we made the decision together to put country first.",
      attribution: "Jill Biden, in an interview with NPR's Newsmakers"
    },
    {
      type: 'paragraph',
      content: "In her memoir, Biden reflects on her four years in the White House, from the January 6 insurrection to her husband's prostate cancer diagnosis and the pardon of their son Hunter Biden. She also writes about the demolition of the White House's East Wing to erect a ballroom under President Trump."
    },
    {
      type: 'stat',
      content: "",
      statValue: "2M+",
      statLabel: "Copies of 'View from the East Wing' sold in first week"
    },
    {
      type: 'paragraph',
      content: "The interview and memoir offer a personal glimpse into one of the most tumultuous periods in modern American politics. Jill Biden's account of the 2024 debate — and her husband's subsequent decision to drop out — provides a behind-the-scenes perspective that has captivated readers and viewers alike."
    }
  ],
  sourceUrl: "https://www.npr.org/2026/06/05/g-s1-126290/up-first-newsletter-immigration-fund-save-act-john-bolton-artificial-intelligence-teachers-brady-atf-doj"
};
// recheck this
// works
// nudge
