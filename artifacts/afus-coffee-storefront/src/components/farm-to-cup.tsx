import Timeline, { type JourneyItem } from '@/components/ui/timeline';

const topStages: JourneyItem[] = [
  {
    id: 'plant',
    meta: 'Stage 01',
    title: 'Plant',
    content:
      'Shade-grown varietals on regenerative plots we visit every season. Soil first, always.',
  },
  {
    id: 'harvest',
    meta: 'Stage 02',
    title: 'Harvest',
    content:
      'Hand-picked at peak ripeness by the same families who planted them. Only the reddest cherries.',
  },
  {
    id: 'process',
    meta: 'Stage 03',
    title: 'Process',
    content:
      'Washed and natural lots dried slowly on raised beds at origin — never rushed, never hidden.',
  },
  {
    id: 'roast',
    meta: 'Stage 04',
    title: 'Roast',
    content:
      'Micro-batch roasts in small drums, dated to the day they leave the roastery.',
  },
];

const bottomStages: JourneyItem[] = [
  {
    id: 'grind',
    meta: 'Stage 05',
    title: 'Grind',
    content:
      'Burr-ground to your brew method at packing, or shipped whole bean for the purists.',
  },
  {
    id: 'brew',
    meta: 'Stage 06',
    title: 'Brew',
    content:
      'Recipes tuned per origin, printed on every bag, with a brew timer inside the fold.',
  },
  {
    id: 'serve',
    meta: 'Stage 07',
    title: 'Serve',
    content:
      'Roasted to order and delivered within days — good coffee has a postcode, and ours is proud.',
  },
];

export function FarmToCupSection() {
  return (
    <Timeline
      eyebrow="Our Story"
      title="Farm to Cup"
      periodLabel="Seven stages, one cup"
      topItems={topStages}
      bottomItems={bottomStages}
      textColor="var(--color-forest)"
      mutedTextColor="#5f6f66"
      activeColor="#ea8f08"
      backgroundColor="#ffffff"
      imageUrl="/afus-yirgacheffe.jpg"
      imageAlt="Bag of Coffee & Co. Yirgacheffe specialty coffee"
      duration={1.4}
    />
  );
}
