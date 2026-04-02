export type NewsCategory = 'All' | 'Transactions' | 'Acquisitions' | 'Recognition' | 'Operations' | 'Capital';

export type BodyBlock =
  | { type: 'lead'; text: string }
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'pullquote'; text: string; attribution: string };

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  date: string;
  publishedDate: string;
  category: Exclude<NewsCategory, 'All'>;
  byline: string;
  readingTime: string;
  summary: string;
  src: string;
  alt: string;
  tags: string[];
  body: BodyBlock[];
  featured?: boolean;
}

export const FEATURED_ARTICLE: NewsArticle = {
  id: 'featured-1',
  slug: 'florida-refinance',
  headline: '$73.5M Refinance Closed Across Florida Select-Service Portfolio',
  date: 'Feb 2026',
  publishedDate: 'March 4, 2026',
  category: 'Capital',
  byline: 'HKB Capital Markets',
  readingTime: '5 min read',
  summary:
    'HKB secured a $73.5 million refinance across four select-service hotels in the Greater Orlando and Tampa Bay markets, reflecting strong trailing twelve-month performance and continued institutional confidence in the platform.',
  src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=85',
  alt: 'Aerial view of Florida select-service hotel portfolio',
  tags: ['Financing', 'Florida', 'Select Service', 'CMBS', 'Value-Add'],
  featured: true,
  body: [
    {
      type: 'lead',
      text: 'HKB Hotel Group announced the successful closing of a $73.5 million refinance across a four-property select-service portfolio located in the Greater Orlando and Tampa Bay markets, marking one of the largest hospitality refinancing transactions in the Southeast this quarter.',
    },
    {
      type: 'p',
      text: 'The portfolio consists of four branded select-service hotels totaling 620 keys, operating under Marriott and Hilton flags. The refinance was structured as a fixed-rate, non-recourse CMBS loan with a 10-year term, replacing existing floating-rate debt that was originated during the group\'s initial acquisition phase in 2021.',
    },
    {
      type: 'p',
      text: 'The transaction reflects a trailing twelve-month NOI increase of 28% across the portfolio, driven by HKB\'s proprietary revenue management platform and a disciplined approach to expense controls during a period of inflationary pressure across the broader hospitality sector.',
    },
    {
      type: 'h3',
      text: 'Strategic Rationale',
    },
    {
      type: 'p',
      text: 'The decision to refinance was driven by three primary factors: locking in favorable long-term rates ahead of anticipated market volatility, extracting approximately $18 million in equity to redeploy into new acquisition opportunities, and eliminating near-term maturity risk associated with the original floating-rate structure.',
    },
    {
      type: 'pullquote',
      text: 'This refinance represents our commitment to identifying underperforming assets and driving value through operational excellence. The 28% NOI growth speaks to the power of our integrated platform.',
      attribution: '— Hari Bhagat, Founder & CEO',
    },
    {
      type: 'p',
      text: 'The extracted equity will be directed toward HKB\'s active acquisition pipeline, which currently includes several value-add opportunities in the Carolinas and Texas markets. The group expects to deploy the capital within the next two quarters, targeting properties with similar repositioning potential.',
    },
    {
      type: 'h3',
      text: 'Market Context',
    },
    {
      type: 'p',
      text: 'The Florida select-service market has demonstrated remarkable resilience, with occupancy rates across the Tampa Bay and Orlando corridors averaging 74.2% in 2025 — outperforming the national select-service average by approximately 600 basis points. Rate growth has been equally strong, with ADR increases of 9.1% year-over-year across the HKB Florida portfolio.',
    },
    {
      type: 'p',
      text: 'Industry analysts note that the combination of population growth, corporate relocation trends, and tourism recovery has created a particularly favorable environment for well-positioned select-service assets in the Sun Belt region. HKB\'s early entry into these markets — and its operational platform — has allowed the group to capture disproportionate upside as market conditions have improved.',
    },
    {
      type: 'p',
      text: 'The refinancing was arranged by JLL Capital Markets and the loan was originated by a major Wall Street conduit lender. Legal counsel was provided by Greenberg Traurig.',
    },
  ],
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'hilton-head-acquisition',
    headline: 'New Acquisition: 220-Key Resort in Hilton Head',
    date: 'Jan 2026',
    publishedDate: 'January 14, 2026',
    category: 'Acquisitions',
    byline: 'HKB Acquisitions',
    readingTime: '3 min read',
    summary:
      'The group expands its resort portfolio with a strategic acquisition on Hilton Head Island, targeting a full repositioning over 18 months with an estimated $12M capital improvement plan.',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=85',
    alt: 'Hyatt Place Atlanta exterior',
    tags: ['Acquisition', 'Resort', 'Hilton Head', 'Repositioning'],
    body: [
      {
        type: 'lead',
        text: 'HKB Hotel Group has completed the acquisition of a 220-key full-service resort on Hilton Head Island, South Carolina, adding a marquee leisure asset to its growing portfolio of value-add hospitality properties.',
      },
      {
        type: 'p',
        text: 'The property was acquired off-market through an existing institutional relationship and represents a compelling basis relative to replacement cost. HKB plans to undertake a comprehensive $12 million capital improvement program over an 18-month timeline, encompassing a full renovation of guestrooms, public spaces, and food and beverage outlets.',
      },
      {
        type: 'h3',
        text: 'Repositioning Strategy',
      },
      {
        type: 'p',
        text: 'Post-renovation, the asset is expected to operate under a premium leisure brand flag. The Hilton Head market has demonstrated consistent demand driven by the Southeastern leisure traveler segment, with compressed inventory and high barriers to new supply providing a favorable backdrop for the repositioning thesis.',
      },
    ],
  },
  {
    id: 'news-2',
    slug: 'top-25-management-company',
    headline: 'HKB Named Top 25 Hotel Management Company',
    date: 'Dec 2025',
    publishedDate: 'December 9, 2025',
    category: 'Recognition',
    byline: 'HKB Communications',
    readingTime: '2 min read',
    summary:
      'Hotel Business Magazine recognized HKB Hotel Group as one of the Top 25 hotel management companies in North America for the third consecutive year.',
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=85',
    alt: 'Marriott Nashville exterior',
    tags: ['Recognition', 'Award', 'Management'],
    body: [
      {
        type: 'lead',
        text: 'Hotel Business Magazine has once again recognized HKB Hotel Group among the Top 25 hotel management companies in North America, marking the third consecutive year the firm has appeared on the prestigious industry ranking.',
      },
      {
        type: 'p',
        text: 'The recognition reflects HKB\'s sustained outperformance across key operational metrics including RevPAR index, guest satisfaction scores, and associate retention rates — all measured against a competitive field of regional and national operators.',
      },
      {
        type: 'h3',
        text: 'A Platform Built on Discipline',
      },
      {
        type: 'p',
        text: '"This recognition is a testament to the hundreds of associates across our portfolio who execute our operational playbook every single day," said CEO Hari Bhagat. "We don\'t manage hotels — we build hospitality businesses."',
      },
    ],
  },
  {
    id: 'news-3',
    slug: 'revpar-outperformance',
    headline: 'RevPAR Outperformance Hits 8.3% Across Portfolio',
    date: 'Nov 2025',
    publishedDate: 'November 18, 2025',
    category: 'Operations',
    byline: 'HKB Asset Management',
    readingTime: '4 min read',
    summary:
      "HKB's managed portfolio delivered an average RevPAR premium of 8.3% over competitive sets in Q3 2025, driven by proprietary revenue management technology and targeted market strategies.",
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=85',
    alt: 'Hotel lobby renovation',
    tags: ['Operations', 'RevPAR', 'Performance', 'Q3 2025'],
    body: [
      {
        type: 'lead',
        text: "HKB Hotel Group's managed portfolio delivered a RevPAR index premium of 8.3% over competitive sets in the third quarter of 2025, continuing a multi-year trend of systematic outperformance driven by the group's proprietary revenue management platform.",
      },
      {
        type: 'p',
        text: 'The result was achieved across a diversified set of 18 managed properties spanning full-service, select-service, and resort segments — demonstrating the scalability of HKB\'s operational approach across asset types and market conditions.',
      },
      {
        type: 'h3',
        text: 'Technology as Competitive Advantage',
      },
      {
        type: 'p',
        text: 'Central to the outperformance is HKB\'s proprietary revenue management stack, which combines real-time competitive set data, demand forecasting models, and automated rate deployment to capture incremental revenue that traditional systems leave on the table.',
      },
    ],
  },
  {
    id: 'news-4',
    slug: 'fund-iii-close',
    headline: 'HKB Capital Closes $120M Hospitality Fund III',
    date: 'Oct 2025',
    publishedDate: 'October 7, 2025',
    category: 'Capital',
    byline: 'HKB Capital Markets',
    readingTime: '4 min read',
    summary:
      'The third institutional fund attracted commitments from family offices and institutional LPs, targeting value-add select-service and full-service assets in the Sun Belt region.',
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=85',
    alt: 'Luxury hotel suite interior',
    tags: ['Capital', 'Fund', 'Institutional', 'Sun Belt'],
    body: [
      {
        type: 'lead',
        text: 'HKB Capital has held the final close of its third institutional hospitality fund, raising $120 million in equity commitments from a diversified base of family offices and institutional limited partners across the United States and Canada.',
      },
      {
        type: 'p',
        text: 'Fund III will target value-add select-service and full-service hotel assets in Sun Belt markets, continuing the investment thesis that has generated net returns of 18.4% and 21.2% respectively for HKB\'s first two institutional funds.',
      },
      {
        type: 'h3',
        text: 'Investment Mandate',
      },
      {
        type: 'p',
        text: 'The fund will focus on off-market and lightly marketed acquisition opportunities in the $15M–$60M individual asset range, leveraging HKB\'s existing brand relationships and operational infrastructure to accelerate value creation post-acquisition.',
      },
    ],
  },
  {
    id: 'news-5',
    slug: 'nashville-disposition',
    headline: '$42M Disposition of Nashville Courtyard Asset',
    date: 'Sep 2025',
    publishedDate: 'September 22, 2025',
    category: 'Transactions',
    byline: 'HKB Capital Markets',
    readingTime: '3 min read',
    summary:
      'HKB completed the successful disposition of a 198-key Courtyard by Marriott in Nashville at a 22% premium to the original acquisition basis after a 36-month hold period.',
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=600&q=85',
    alt: 'Hotel exterior dusk photography',
    tags: ['Transaction', 'Disposition', 'Nashville', 'Courtyard'],
    body: [
      {
        type: 'lead',
        text: 'HKB Hotel Group has completed the disposition of the 198-key Courtyard by Marriott Nashville Downtown for $42 million, realizing a 22% premium to the original acquisition basis and generating a net IRR of approximately 24% for fund investors over a 36-month hold.',
      },
      {
        type: 'p',
        text: 'The asset was acquired in 2022 as a value-add opportunity with below-market ADR and a deferred capital expenditure backlog. Over the hold period, HKB executed a $6.2 million renovation and implemented its proprietary revenue management system, driving a 31% NOI improvement.',
      },
      {
        type: 'h3',
        text: 'Execution Against Business Plan',
      },
      {
        type: 'p',
        text: 'The transaction was brokered by CBRE Hotels and attracted significant institutional interest, with the winning bid exceeding the original ask by 8%. The disposition reflects HKB\'s discipline in executing full-cycle investment theses and returning capital to investors at or ahead of underwritten targets.',
      },
    ],
  },
  {
    id: 'news-6',
    slug: 'texas-portfolio-acquisition',
    headline: 'HKB Acquires 3-Property Texas Select-Service Portfolio',
    date: 'Aug 2025',
    publishedDate: 'August 12, 2025',
    category: 'Acquisitions',
    byline: 'HKB Acquisitions',
    readingTime: '3 min read',
    summary:
      "A $56 million acquisition of three Hyatt-branded select-service hotels across Austin and Dallas, expanding HKB's Texas footprint to seven managed properties.",
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=85',
    alt: 'Hotel development site',
    tags: ['Acquisition', 'Texas', 'Select Service', 'Hyatt'],
    body: [
      {
        type: 'lead',
        text: 'HKB Hotel Group has closed on a $56 million acquisition of a three-property Hyatt-branded select-service portfolio spanning Austin and Dallas, bringing the group\'s total Texas managed property count to seven and solidifying its position as one of the leading hospitality operators in the state.',
      },
      {
        type: 'p',
        text: 'The portfolio comprises a 142-key Hyatt Place in Austin\'s tech corridor, a 168-key Hyatt House in North Dallas, and a 179-key Hyatt Place adjacent to Dallas Love Field Airport. All three properties are currently operational and generating positive cash flow, with significant upside identified through revenue management improvements and targeted capital investment.',
      },
      {
        type: 'h3',
        text: 'Expanding the Texas Platform',
      },
      {
        type: 'p',
        text: 'Texas continues to rank among HKB\'s highest-conviction markets, driven by above-average GDP growth, corporate relocation activity, and a constrained new supply pipeline in the select-service segment. The group\'s existing operational infrastructure in the state provides immediate scale advantages for the newly acquired assets.',
      },
    ],
  },
];

export const NEWS_FILTERS: { label: string; value: NewsCategory }[] = [
  { label: 'All', value: 'All' },
  { label: 'Transactions', value: 'Transactions' },
  { label: 'Acquisitions', value: 'Acquisitions' },
  { label: 'Recognition', value: 'Recognition' },
  { label: 'Operations', value: 'Operations' },
  { label: 'Capital', value: 'Capital' },
];

export const ALL_ARTICLES: NewsArticle[] = [FEATURED_ARTICLE, ...NEWS_ARTICLES];
