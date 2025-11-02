// Viral Content Engine - Marketing Power Tools

// Viral Hook Templates (Proven High-Converting Openers)
export const VIRAL_HOOKS = {
  curiosity: [
    "You won't believe what happened when I tried this...",
    "The secret nobody tells you about {topic}...",
    "What I learned after spending $10k on {topic}...",
    "I was skeptical until I saw these results...",
    "This changed everything I thought I knew about {topic}...",
    "Most people don't know this about {topic}...",
    "I tested this for 30 days and here's what happened...",
    "The truth about {topic} that no one talks about..."
  ],
  urgency: [
    "Last chance to see this before it's gone...",
    "Only 24 hours left to take advantage of this...",
    "This opportunity closes in {time}...",
    "Don't miss out - this is ending soon...",
    "Limited spots available for {offer}...",
    "Time-sensitive: You need to see this NOW..."
  ],
  valueProposition: [
    "How to 10x your {benefit} in 30 days...",
    "The fastest way to get {result}...",
    "Free method to {benefit} that actually works...",
    "How I went from {before} to {after} in {time}...",
    "The only {solution} you'll ever need...",
    "Get {result} without {pain point}...",
    "Step-by-step guide to {desired outcome}..."
  ],
  social_proof: [
    "How 10,000+ people are using this to {benefit}...",
    "Why everyone is talking about {topic} right now...",
    "Join 50k+ people who discovered this {solution}...",
    "The method top {industry} pros use to {benefit}...",
    "What successful {niche} people know that you don't..."
  ],
  controversy: [
    "Unpopular opinion: {hot take}...",
    "Why {common belief} is completely wrong...",
    "I'm going to say what everyone's thinking but won't say...",
    "The truth about {topic} will make you angry...",
    "Stop doing {common practice} - here's why..."
  ],
  storytelling: [
    "3 years ago I was broke. Today I...",
    "My biggest mistake cost me {amount} - don't repeat it...",
    "The moment everything changed for me was when...",
    "I almost gave up. Then this happened...",
    "From rock bottom to {achievement} - my journey..."
  ]
};

// Trending Topics & Keywords Database
export const TRENDING_KEYWORDS = {
  business: [
    "side hustle", "passive income", "online business", "digital marketing",
    "make money online", "ecommerce", "dropshipping", "affiliate marketing",
    "content creation", "personal brand", "AI tools", "automation"
  ],
  finance: [
    "crypto", "NFTs", "investing", "stocks", "trading", "wealth building",
    "financial freedom", "retire early", "dividend income", "real estate"
  ],
  lifestyle: [
    "productivity", "morning routine", "habits", "self improvement",
    "mindset", "motivation", "success tips", "time management", "wellness"
  ],
  tech: [
    "AI", "ChatGPT", "automation", "no-code", "SaaS", "productivity tools",
    "workflow", "remote work", "digital nomad", "tech stack"
  ]
};

// Viral Hashtag Generator
export function generateViralHashtags(topic: string, platform: string): string[] {
  const platformHashtags = {
    twitter: [
      "#Trending", "#Viral", "#MustRead", "#Thread", "#Tips",
      "#Marketing", "#Business", "#Success", "#GrowthHacking", "#Entrepreneur"
    ],
    instagram: [
      "#Viral", "#Trending", "#Explore", "#ForYou", "#Discover",
      "#Motivation", "#Success", "#Business", "#Lifestyle", "#Goals",
      "#Hustle", "#GrowthMindset", "#Entrepreneur", "#Marketing", "#Inspo"
    ],
    tiktok: [
      "#FYP", "#ForYou", "#ForYouPage", "#Viral", "#Trending",
      "#LifeHack", "#Tutorial", "#HowTo", "#LearnOnTikTok", "#Discover"
    ]
  };

  const base = platformHashtags[platform as keyof typeof platformHashtags] || platformHashtags.twitter;

  // Add topic-specific hashtags
  const topicWords = topic.toLowerCase().split(' ');
  const topicHashtags = topicWords
    .filter(word => word.length > 3)
    .map(word => `#${word.charAt(0).toUpperCase() + word.slice(1)}`);

  return [...base.slice(0, 10), ...topicHashtags.slice(0, 5)];
}

// AI Content Generator (template-based for now)
export function generateViralContent(params: {
  topic: string;
  hookType: keyof typeof VIRAL_HOOKS;
  platform: string;
  targetUrl?: string;
}): string {
  const { topic, hookType, platform, targetUrl } = params;

  // Get random hook from selected type
  const hooks = VIRAL_HOOKS[hookType];
  const hook = hooks[Math.floor(Math.random() * hooks.length)];
  const processedHook = hook.replace('{topic}', topic);

  // Platform-specific content structure
  let content = '';

  if (platform === 'twitter') {
    content = `${processedHook}

🔥 This is game-changing for anyone in ${topic}

💡 Quick breakdown:
• Point 1: Major benefit
• Point 2: Key insight
• Point 3: Action step

🚀 Want the full method? Check it out here:
${targetUrl || 'Link in bio'}

#Viral #${topic.replace(/\s+/g, '')}`;
  } else if (platform === 'instagram') {
    content = `${processedHook}

If you're interested in ${topic}, you NEED to see this 👇

✨ Here's what you'll discover:
1️⃣ The exact strategy I used
2️⃣ Step-by-step breakdown
3️⃣ Real results you can replicate

💰 This changed everything for me

🔗 Full details in my bio or DM me "INFO"

${generateViralHashtags(topic, 'instagram').slice(0, 15).join(' ')}`;
  } else if (platform === 'tiktok') {
    content = `${processedHook}

Here's the truth about ${topic} 👀

✅ What works
✅ What doesn't
✅ What YOU should do

Comment "LINK" and I'll send you the full breakdown 🔥

${generateViralHashtags(topic, 'tiktok').slice(0, 8).join(' ')}`;
  }

  return content;
}

// Engagement Time Optimizer
export function getBestPostingTimes(platform: string): Date[] {
  const now = new Date();
  const bestTimes: Date[] = [];

  // Platform-specific optimal posting times (based on engagement data)
  const optimalHours: { [key: string]: number[] } = {
    twitter: [9, 12, 15, 18, 21], // Peak engagement hours
    instagram: [11, 13, 19, 21],
    tiktok: [7, 12, 16, 19, 22]
  };

  const hours = optimalHours[platform] || optimalHours.twitter;

  // Generate posting times for the next 7 days
  for (let day = 0; day < 7; day++) {
    for (const hour of hours) {
      const postTime = new Date(now);
      postTime.setDate(postTime.getDate() + day);
      postTime.setHours(hour, 0, 0, 0);

      // Only include future times
      if (postTime > now) {
        bestTimes.push(postTime);
      }
    }
  }

  return bestTimes.slice(0, 20); // Return next 20 optimal times
}

// Content Performance Predictor
export function predictViralPotential(content: string): {
  score: number;
  factors: { name: string; score: number; reason: string }[];
  suggestions: string[];
} {
  const factors: { name: string; score: number; reason: string }[] = [];
  const suggestions: string[] = [];

  // Hook strength (first 10 words)
  const firstWords = content.split(' ').slice(0, 10).join(' ').toLowerCase();
  const powerWords = ['secret', 'truth', 'revealed', 'exposed', 'shocking', 'amazing', 'must', 'never', 'always', 'proven'];
  const hookPowerWords = powerWords.filter(word => firstWords.includes(word)).length;
  const hookScore = Math.min(100, hookPowerWords * 25);
  factors.push({
    name: 'Hook Strength',
    score: hookScore,
    reason: hookPowerWords > 0 ? `Contains ${hookPowerWords} power word(s)` : 'Add power words to grab attention'
  });
  if (hookScore < 50) suggestions.push('Add power words like "secret", "revealed", "shocking" to your opening');

  // Emoji usage
  const emojiCount = (content.match(/[\u{1F300}-\u{1F9FF}]/gu) || []).length;
  const emojiScore = Math.min(100, emojiCount * 20);
  factors.push({
    name: 'Emoji Usage',
    score: emojiScore,
    reason: emojiCount > 0 ? `Contains ${emojiCount} emoji(s)` : 'No emojis found'
  });
  if (emojiScore < 60) suggestions.push('Add 3-5 relevant emojis to increase engagement');

  // Call-to-action
  const ctaWords = ['click', 'link', 'check', 'visit', 'dm', 'comment', 'share', 'follow', 'join'];
  const hasCTA = ctaWords.some(word => content.toLowerCase().includes(word));
  const ctaScore = hasCTA ? 100 : 0;
  factors.push({
    name: 'Call-to-Action',
    score: ctaScore,
    reason: hasCTA ? 'Contains clear CTA' : 'Missing call-to-action'
  });
  if (!hasCTA) suggestions.push('Add a clear call-to-action (e.g., "Click the link", "DM me", "Comment below")');

  // Hashtag presence
  const hashtagCount = (content.match(/#\w+/g) || []).length;
  const hashtagScore = Math.min(100, hashtagCount * 10);
  factors.push({
    name: 'Hashtags',
    score: hashtagScore,
    reason: hashtagCount > 0 ? `Contains ${hashtagCount} hashtag(s)` : 'No hashtags found'
  });
  if (hashtagCount < 5) suggestions.push('Add 5-10 relevant trending hashtags');

  // Length optimization (140-280 chars is sweet spot for Twitter)
  const length = content.length;
  const lengthScore = length >= 140 && length <= 280 ? 100 : length < 140 ? 60 : 40;
  factors.push({
    name: 'Length',
    score: lengthScore,
    reason: length >= 140 && length <= 280 ? 'Optimal length' : length < 140 ? 'Too short' : 'Too long'
  });
  if (length < 140) suggestions.push('Expand your content to 140-280 characters for better engagement');

  // Numbers/statistics
  const hasNumbers = /\d+/.test(content);
  const numberScore = hasNumbers ? 100 : 0;
  factors.push({
    name: 'Numbers/Stats',
    score: numberScore,
    reason: hasNumbers ? 'Contains specific numbers' : 'No numbers or statistics'
  });
  if (!hasNumbers) suggestions.push('Add specific numbers or statistics to increase credibility');

  // Calculate overall viral score
  const totalScore = Math.round(factors.reduce((sum, f) => sum + f.score, 0) / factors.length);

  return {
    score: totalScore,
    factors,
    suggestions
  };
}

// Competitor Analysis Data
export interface CompetitorInsight {
  username: string;
  platform: string;
  avgEngagement: number;
  topPerformingPosts: string[];
  bestHashtags: string[];
  postingFrequency: string;
  contentThemes: string[];
}

// Influencer Scoring System
export function scoreInfluencer(data: {
  followers: number;
  avgEngagementRate?: number;
  niche?: string;
  isVerified?: boolean;
}): {
  score: number;
  tier: string;
  estimatedReach: number;
  dmPriority: 'high' | 'medium' | 'low';
} {
  const { followers, avgEngagementRate = 3, isVerified = false } = data;

  // Calculate base score
  let score = 0;

  // Follower score (0-40 points)
  if (followers < 10000) score += 10;
  else if (followers < 50000) score += 20;
  else if (followers < 100000) score += 30;
  else score += 40;

  // Engagement rate score (0-40 points)
  const engagementScore = Math.min(40, avgEngagementRate * 8);
  score += engagementScore;

  // Verification bonus (0-20 points)
  if (isVerified) score += 20;

  // Determine tier
  let tier = 'Bronze';
  if (score >= 80) tier = 'Diamond';
  else if (score >= 65) tier = 'Gold';
  else if (score >= 45) tier = 'Silver';

  // Estimate reach (followers * engagement rate)
  const estimatedReach = Math.round(followers * (avgEngagementRate / 100));

  // DM priority
  const dmPriority: 'high' | 'medium' | 'low' =
    tier === 'Diamond' || tier === 'Gold' ? 'high' :
    tier === 'Silver' ? 'medium' : 'low';

  return {
    score,
    tier,
    estimatedReach,
    dmPriority
  };
}

// Smart DM Personalization
export function generatePersonalizedDM(params: {
  influencerName: string;
  platform: string;
  niche?: string;
  yourOffer: string;
}): string {
  const { influencerName, platform, niche, yourOffer } = params;

  const templates = [
    `Hey ${influencerName}! 👋

I've been following your ${niche || 'content'} on ${platform} and I'm genuinely impressed by your engagement.

I have something that could be a game-changer for your audience - ${yourOffer}

Would you be open to a quick partnership discussion? I think this could bring massive value to your followers.

Let me know if you're interested! 🚀`,

    `${influencerName} - your ${platform} content is 🔥

Quick question: Are you open to collaborations that could drive serious value for your audience?

I'm working on ${yourOffer} and I think your audience would love it.

Could be a win-win. Interested? 💰`,

    `Hi ${influencerName},

Not to waste your time, but I've got an opportunity that could benefit both of us.

${yourOffer}

Your audience in ${niche || 'this space'} would get real value, and we can make it worth your while.

5 minute call to discuss? 📞`
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// Viral Content Calendar Generator
export function generateContentCalendar(days: number, platform: string, topic: string): Array<{
  date: Date;
  content: string;
  hashtags: string[];
  bestTime: Date;
}> {
  const calendar = [];
  const hookTypes = Object.keys(VIRAL_HOOKS) as Array<keyof typeof VIRAL_HOOKS>;
  const bestTimes = getBestPostingTimes(platform);

  for (let i = 0; i < days; i++) {
    const hookType = hookTypes[i % hookTypes.length];
    const content = generateViralContent({ topic, hookType, platform });
    const hashtags = generateViralHashtags(topic, platform);
    const bestTime = bestTimes[i % bestTimes.length];

    calendar.push({
      date: bestTime,
      content,
      hashtags,
      bestTime
    });
  }

  return calendar;
}

// Growth Metrics Calculator
export function calculateGrowthMetrics(data: {
  currentFollowers: number;
  previousFollowers: number;
  totalEngagement: number;
  totalPosts: number;
  daysActive: number;
}): {
  followerGrowthRate: number;
  avgEngagementRate: number;
  growthProjection30Days: number;
  viralityScore: number;
} {
  const { currentFollowers, previousFollowers, totalEngagement, totalPosts, daysActive } = data;

  const followerGrowth = currentFollowers - previousFollowers;
  const followerGrowthRate = previousFollowers > 0
    ? (followerGrowth / previousFollowers) * 100
    : 0;

  const avgEngagementRate = currentFollowers > 0 && totalPosts > 0
    ? (totalEngagement / (currentFollowers * totalPosts)) * 100
    : 0;

  const dailyGrowthRate = daysActive > 0 ? followerGrowth / daysActive : 0;
  const growthProjection30Days = Math.round(currentFollowers + (dailyGrowthRate * 30));

  // Virality score (0-100)
  const viralityScore = Math.min(100, Math.round(
    (followerGrowthRate * 0.4) +
    (avgEngagementRate * 10 * 0.4) +
    (totalPosts > 0 ? 20 : 0)
  ));

  return {
    followerGrowthRate: Math.round(followerGrowthRate * 100) / 100,
    avgEngagementRate: Math.round(avgEngagementRate * 100) / 100,
    growthProjection30Days,
    viralityScore
  };
}
