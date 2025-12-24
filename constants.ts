import { QuoteData } from './types';

export const PODCAST_DATA: QuoteData[] = [
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 1,
    quote: '如何在充满巨大混乱的人生中寻找平静， 保持热情。',
    quoteEndDisplay: '0:07:05',
    commentVol: 10,
    seconds: 425
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 2,
    quote: '混乱是这个世界唯一确定的事情。',
    quoteEndDisplay: '0:07:38',
    commentVol: 14,
    seconds: 458
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 3,
    quote: '在混乱主宰的世界里，任何追求秩序的尝试注定失败。',
    quoteEndDisplay: '0:10:05',
    commentVol: 12,
    seconds: 605
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 4,
    quote: '生命没有意义，也无所谓意义。一切都无关紧要，你也无关紧要。',
    quoteEndDisplay: '0:21:12',
    commentVol: 40,
    seconds: 1272
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 5,
    quote: '自然界中无飞跃，一切都是模糊的，连续的，互相关联的。而那些等级分类标签，那个试图在这个无飞跃的世界里去分类的行为，其实不过是希望秩序和确定感的人类强加上去的而已。',
    quoteEndDisplay: '0:26:50',
    commentVol: 32,
    seconds: 1610
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 6,
    quote: '是目标让一个人的生命，焕然一新。',
    quoteEndDisplay: '0:29:02',
    commentVol: 42,
    seconds: 1742
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 7,
    quote: '厄运只要过去，我便从不为其担忧。',
    quoteEndDisplay: '0:32:39',
    commentVol: 21,
    seconds: 1959
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 8,
    quote: '根据某个哲学理论，一些事物只有获得名字才能真正存在。比如正义，怀旧，无限，爱与罪恶这些抽象的概念。这个理论认为，这些概念并非挂在天上，等着人类去发现，而是等到有人为他们命名时才突然成型。当名字叫出口的瞬间，这些概念就变成了真实存在的食物，也就是说，它们从此可以影响现实。',
    quoteEndDisplay: '0:34:59',
    commentVol: 36,
    seconds: 2099
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 9,
    quote: '万物皆有半衰期：任何事情都会随着时间的逝去加快地在你的心目中失去那个记忆的重量。',
    quoteEndDisplay: '0:43:16',
    commentVol: 30,
    seconds: 2596
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 10,
    quote: '宇宙充满混乱，熵一直在增加，我们也确实可以怨天尤人，但是最终别忘了，最重要的就是我们始终拥有选择。',
    quoteEndDisplay: '0:46:34',
    commentVol: 51,
    seconds: 2794
  },
  {
    epId: 'E37',
    epTitle: '鱼不存在',
    quoteId: 11,
    quote: '由此观之，生命何等壮丽恢弘。',
    quoteEndDisplay: '0:47:14',
    commentVol: 32,
    seconds: 2834
  }
];

export const THEME_COLORS = {
  primary: '#0f172a', // Slate 900
  secondary: '#64748b', // Slate 500
  accent: '#0ea5e9', // Sky 500
  highlight: '#f43f5e', // Rose 500
  bg: '#f8fafc', // Slate 50
};

export interface SemanticCoordinates {
  philoX: number; // -10 (Chaos) to 10 (Order)
  philoY: number; // -10 (Acceptance) to 10 (Agency)
  emoX: number;   // -10 (Rational) to 10 (Emotional)
  emoY: number;   // -10 (Despair) to 10 (Hope)
  clusterName: string;
}

export const SEMANTIC_MAPPING: Record<number, SemanticCoordinates> = {
  1: { philoX: -6, philoY: 6, emoX: 5, emoY: 6, clusterName: 'Stoic Resilience' },
  2: { philoX: -9, philoY: -5, emoX: -4, emoY: -2, clusterName: 'Radical Truth' },
  3: { philoX: -7, philoY: -7, emoX: -7, emoY: -5, clusterName: 'Nihilism' },
  4: { philoX: -8, philoY: -9, emoX: -2, emoY: -9, clusterName: 'Nihilism' },
  5: { philoX: 6, philoY: 4, emoX: -8, emoY: -3, clusterName: 'Deconstruction' },
  6: { philoX: 8, philoY: 8, emoX: 6, emoY: 7, clusterName: 'Constructivism' },
  7: { philoX: -4, philoY: 7, emoX: 4, emoY: 5, clusterName: 'Stoic Resilience' },
  8: { philoX: 7, philoY: 6, emoX: 3, emoY: 4, clusterName: 'Constructivism' },
  9: { philoX: -6, philoY: -3, emoX: -5, emoY: -4, clusterName: 'Radical Truth' },
  10: { philoX: -2, philoY: 9, emoX: 6, emoY: 8, clusterName: 'Stoic Resilience' },
  11: { philoX: -1, philoY: 5, emoX: 9, emoY: 9, clusterName: 'Awe' }
};