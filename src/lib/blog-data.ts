import { PlaceHolderImages } from '@/lib/placeholder-images';

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
  content: string;
  image?: {
    imageUrl: string;
    description: string;
    imageHint?: string;
  };
}

const blogHeroImage = PlaceHolderImages.find((img) => img.id === 'blog-hero');

export const blogPosts: BlogPost[] = [
  {
    slug: 'navigating-regulatory-landscape',
    title: 'Navigating the Regulatory Landscape: Compliance Essentials for African Startups',
    category: 'Startups',
    excerpt: 'Understanding the complex web of regulations is crucial for startups in Africa. This guide breaks down the key compliance requirements.',
    author: 'Daniel',
    date: 'October 24, 2024',
    content: `Starting a business in Africa is an exciting venture, filled with opportunities and potential for growth. However, one of the biggest challenges that startups face is navigating the complex regulatory landscape. Compliance is not just a legal requirement; it is a critical component of sustainable business growth.

    In this article, we will explore the essential compliance requirements for African startups, from company registration to tax obligations and sector-specific regulations.

    First and foremost, company registration is the foundation of any legitimate business. Depending on the country, this process can vary significantly. It is important to understand the specific requirements of the jurisdiction in which you operate.

    Tax compliance is another critical area. Startups must be aware of their tax obligations, including corporate income tax, value-added tax (VAT), and payroll taxes. Failure to comply with tax laws can result in severe penalties and reputational damage.

    Sector-specific regulations also play a significant role. For example, fintech startups must adhere to strict financial regulations, while healthcare startups must comply with health and safety standards.

    In conclusion, navigating the regulatory landscape is a complex but necessary task for African startups. By staying informed and compliant, startups can build a solid foundation for long-term success.`,
    image: blogHeroImage ? {
        imageUrl: blogHeroImage.imageUrl,
        description: blogHeroImage.description,
        imageHint: blogHeroImage.imageHint
    } : undefined
  },
  {
    slug: 'financial-resilience-strategies',
    title: 'Financial Resilience: Strategies for MSMEs in Volatile Markets',
    category: 'Finance',
    excerpt: 'In volatile markets, financial resilience is key to survival. Learn how MSMEs can build a robust financial foundation.',
    author: 'Daniel',
    date: 'November 10, 2024',
    content: `Financial resilience is the ability of a business to withstand and recover from financial shocks. For MSMEs operating in volatile markets, this is especially important.

    One of the key strategies for building financial resilience is diversification. By diversifying revenue streams, businesses can reduce their reliance on a single source of income and spread their risk.

    Another important strategy is maintaining a healthy cash flow. Cash is king, and businesses must ensure that they have enough liquidity to meet their short-term obligations.

    Cost management is also crucial. By keeping costs under control, businesses can improve their profitability and build a financial cushion.

    Finally, access to finance is essential. MSMEs must explore various financing options, including bank loans, equity financing, and grants, to support their growth and resilience.`,
     image: blogHeroImage ? {
        imageUrl: blogHeroImage.imageUrl,
        description: blogHeroImage.description,
        imageHint: blogHeroImage.imageHint
    } : undefined
  }
];
