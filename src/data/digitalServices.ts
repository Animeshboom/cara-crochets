import { inr } from '../lib/money'
import { GROWTH_ADS_MONTHLY, META_MANAGEMENT_MONTHLY, META_SETUP, SOCIAL } from '../lib/pricing'

/** Animesh Ray's WhatsApp number: digits only, with country code. */
export const WHATSAPP_NUMBER = '917008665245'
export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const MESSAGES = {
  starter: `Hi, I am interested in your Social Media Starter package at ${inr(SOCIAL.starter.price)} per month. Please share more details.`,
  growth: `Hi, I am interested in your Social Media Growth + Meta Ads package at ${inr(GROWTH_ADS_MONTHLY)} per month. Please share the details.`,
  ads: 'Hi, I would like to discuss Meta Ads setup and management for my business.',
}
export type Enquiry = keyof typeof MESSAGES

export const HIGHLIGHTS = [
  ['Social Media Management', 'Planning, posting and upkeep for your Instagram and Facebook presence.'],
  ['Content & Creative Support', 'Your photos and footage, presented and laid out ready to post.'],
  ['Meta Ads Management', 'Advertising on Facebook and Instagram, planned, monitored and reported.'],
]

export const STARTER_IDEAL = ['Small businesses', 'Startups', 'Boutiques', 'Instagram sellers', 'Handmade product brands', 'Businesses starting on social media']
export const STARTER_GETS: [string, string[]][] = [
  ['Account management', ['Instagram account management', 'Facebook page management', 'Basic profile optimization', 'Bio and business information improvement', 'Profile presentation recommendations', 'Basic account activity monitoring']],
  ['Content planning', ['Monthly content calendar', 'Content topic suggestions', 'Post planning', 'Caption suggestions', 'Relevant hashtag research', 'Recommendations for existing content']],
  ['Creative assistance', ['Up to 8 static social media creatives per month', 'Help improving how your photos are presented', 'Basic graphic design', 'Branding consistency', 'Post layout and presentation improvements', 'Creative suggestions']],
  ['Publishing and management', ['Post scheduling', 'Publishing agreed content', 'Basic posting consistency', 'Instagram and Facebook coordination']],
  ['Reporting', ['Monthly performance summary', 'Basic engagement overview', 'Reach and impressions where available', 'Content performance observations', 'Suggestions for the next month']],
]
export const STARTER_EXCLUDES = ['Meta Ads campaign management', 'Paid advertising budget', 'Professional photography', 'Product photoshoots', 'Professional video production or shooting', 'Influencer marketing', 'Paid collaborations', 'Customer support and DM handling', 'Order management', 'Sales management', 'Website development', 'Unlimited content creation', 'Unlimited revisions', 'Additional social platforms']

export const GROWTH_IDEAL = ['Growing e-commerce brands', 'Online stores', 'Instagram sellers', 'Clothing and fashion brands', 'Handmade businesses', 'Businesses wanting more awareness and reach']
export const GROWTH_MANAGEMENT = ['Instagram account management', 'Facebook page management', 'Profile optimization', 'Monthly content strategy', 'Content calendar', 'Caption writing assistance', 'Hashtag research', 'Post scheduling', 'Publishing and coordination', 'Basic engagement monitoring', 'Monthly performance reporting']
export const DRAFT_TYPES = ['Social media post designs', 'Promotional creatives', 'Product showcase designs', 'Reel concepts', 'Reel scripts', 'Short-form video editing drafts', 'Campaign creatives', 'Product announcements']
export const DRAFT_TERMS = [
  'You supply the original product photographs and video footage.',
  'You provide product information, offers and brand assets.',
  'We improve the presentation and turn your material into ready-to-post content.',
  'Content types are planned around the campaign and the material available.',
  'The 8 drafts are a combined weekly total across all content types. They are not 8 finished video reels.',
  'Nothing is published without your approval.',
  'Each content draft includes 2 rounds of changes.',
  'Content beyond the agreed scope is charged separately.',
]
export const ADS_WORK = ['Advertising strategy', 'Audience research', 'Target audience selection', 'Campaign planning', 'Campaign setup', 'Ad set configuration', 'Advertising creative coordination', 'Campaign launch', 'Performance monitoring', 'Budget allocation guidance', 'Campaign optimization', 'Performance analysis', 'Monthly advertising report', 'Recommendations for improvement']
export const METRICS = ['Advertising expenditure', 'Impressions', 'Reach', 'Clicks', 'Link clicks', 'CTR', 'CPC', 'CPM', 'Leads or conversions, where set up and measurable', 'Campaign observations', 'Recommendations for future campaigns']
export const ACCOUNT_HELP = ['Configuring Meta Business Suite', 'Setting up authorized advertising account access', 'Configuring campaigns', 'Advertising recommendations', 'Keeping campaigns transparent', 'Sharing performance updates']
export const GROWTH_EXCLUDES = ['Actual Meta advertising spend', 'Professional product photoshoots', 'Professional video shooting', 'Influencer marketing charges', 'Influencer collaboration fees', 'Paid stock images or premium assets', 'Customer service and order processing', 'Website development', 'Landing page development', 'Website hosting and domain', 'Third-party software subscriptions', 'Guaranteed sales', 'Guaranteed leads', 'Guaranteed advertising results', 'Unlimited revisions', 'Unlimited content requests', '24/7 social media handling']

export const FEES = [
  ['Initial Meta Ads setup', `${inr(META_SETUP)} one-time`],
  ['Meta Ads management', `${inr(META_MANAGEMENT_MONTHLY)}/month`],
  ['Advertising budget', 'Decided by you, paid to Meta'],
]

export const COMPARISON: [string, string, string][] = [
  ['Monthly fee', inr(SOCIAL.starter.price), inr(GROWTH_ADS_MONTHLY)],
  ['Instagram management', 'Yes', 'Yes'],
  ['Facebook management', 'Yes', 'Yes'],
  ['Profile optimization', 'Yes', 'Yes'],
  ['Content planning', 'Yes', 'Yes'],
  ['Monthly content calendar', 'Yes', 'Yes'],
  ['Static creatives', '8/month', 'Part of the weekly drafts'],
  ['Ready-to-post drafts', 'No fixed weekly commitment', 'Up to 8/week'],
  ['Caption assistance', 'Yes', 'Yes'],
  ['Hashtag research', 'Yes', 'Yes'],
  ['Scheduling and publishing', 'Yes', 'Yes'],
  ['Meta Ads management', 'No', 'Yes'],
  ['Audience research', 'No', 'Yes'],
  ['Campaign optimization', 'No', 'Yes'],
  ['Reports', 'Basic social report', 'Social and advertising report'],
  ['Actual ad spend', 'Not applicable', 'Paid separately to Meta'],
]

export const OWNERSHIP = ['Your Instagram accounts stay your property.', 'Your Facebook pages stay your property.', 'Meta Business Manager stays under your control.', 'Advertising accounts stay under your ownership.', 'We receive authorized access to perform the agreed services.', 'You control your advertising payment methods.', 'You can review campaign performance and spending.']

export const STEPS = [
  ['Initial discussion', 'We learn about your business, products and objectives.', 'Together'],
  ['Account access', 'You grant authorized Instagram, Facebook and advertising account access.', 'You'],
  ['Content collection', 'You send product photos, videos, brand assets and business information.', 'You'],
  ['Content planning', 'We prepare the monthly content plan and campaign direction.', 'We do'],
  ['Creative preparation', 'We create the agreed drafts and improve your material.', 'We do'],
  ['Your approval', 'You review and approve the content.', 'You'],
  ['Publishing and launch', 'Agreed posts are scheduled and approved campaigns launched.', 'We do'],
  ['Monitoring', 'We watch the available campaign and social performance.', 'We do'],
  ['Monthly reporting', 'You receive a performance report and recommendations.', 'We do'],
]

/** The nine steps, grouped three at a time. */
export const PHASES = [
  ['Getting started', 'Once, at the beginning'],
  ['Plan and approve', 'Before anything goes out'],
  ['Publish and report', 'While campaigns run'],
] as const

export const TERMS = [
  'Both packages are monthly services.',
  'Monthly service fees are separate from website development fees.',
  'Social Media Growth + Meta Ads includes both social media management and Meta Ads management.',
  `The ${inr(META_SETUP)} Meta Ads setup fee is charged once, when initial setup is required.`,
  'Actual advertising spend is separate, and you choose the budget.',
  'Work outside the agreed scope is charged separately.',
  'Delivery depends on receiving your material and approvals on time.',
  'Each content draft includes 2 rounds of changes.',
  'You can cancel a monthly plan with 15 days’ notice.',
  'Fees already paid are not refunded.',
]

export const FAQS = [
  ['Is social media management part of the website price?', 'No. Website development, social media management and paid advertising are separate services.'],
  ['What do the 8 weekly drafts mean?', 'Up to 8 pieces of ready-to-post content a week in total, made from the material you supply. It is not a promise of 8 finished reels.'],
  ['Does the management fee include the ads themselves?', 'No. You decide the advertising budget and pay Meta directly from your own account.'],
  ['Do you guarantee sales or leads?', 'No. Sales, leads, conversions and return on ad spend are not guaranteed.'],
  ['Do you need my passwords?', 'We use Meta’s access and business permission system wherever possible, so you do not have to share personal passwords.'],
]
