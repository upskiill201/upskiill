import type { OriginalLesson } from '../../../../../src/originals/originals-authoring.types';

/** Chapter 3 · Lesson 1. Story with a choice: the wedding outfit question. */
const lesson: OriginalLesson = {
  key: 'l01',
  title: 'The wedding outfit question',
  summary: '$850 for cousin Cristina\'s wedding outfits. Ada\'s mum expects her to buy it. Her Mexico plan says she can\'t. It isn\'t a gym membership; it\'s family. What does Ada do?',
  minutes: 12,
  outcomes: [
    'See that some spending is about values, not just need or want',
    'Find a way to honour what matters without overspending',
    'Talk to family about money calmly',
  ],
  learn: [
    {
      kind: 'story',
      title: 'Friday deadline',
      beats: [
        { speaker: 'narrator', text: 'Thursday night. The wedding outfit payment is due tomorrow. The family WhatsApp has 140 unread messages, most of them photos of fabric.' },
        { speaker: 'ada', text: 'If I don\'t buy it, I\'m the only cousin in different clothes in every photo. Mum will be embarrassed. But $850...' },
        { speaker: 'narrator', text: 'Naomi looks up from her sewing machine. She sells fabric for a living.' },
        { speaker: 'narrator', text: '"The $850 pack is fabric, headpiece and the tailor your aunt chose. The fabric alone is about $400. My tailor friend sews for $150. Your own headpiece is fine; nobody checks."' },
        { speaker: 'ada', text: 'Wait. I can wear the wedding outfit for $550?' },
        { speaker: 'tey', text: 'Here\'s the thing: family matters enormously to Ada. Cutting it to zero would cost her something money can\'t fix. But "matters a lot" doesn\'t have to mean "pay whatever is asked". What should she do?' },
      ],
      choice: {
        prompt: 'What should Ada do?',
        options: [
          { text: 'Pay the full $850 pack: it\'s family.', outcome: 'She honours the family, at $300 more than she needs to. That $300 is a fifth of a month of the Mexico plan, for no extra joy.' },
          { text: 'Don\'t buy it: Mexico comes first.', outcome: 'She saves $850 and loses something she really values: being part of the day with her family. That\'s a cost too.' },
          { text: 'Buy the fabric, use Naomi\'s tailor and her own headpiece: about $550. Call Mum first to explain.', outcome: 'Yes. Family stays at the top of her values, she\'s in every photo, and she saves $300. Mum\'s reply: "Clever girl. Your aunt overcharges anyway."', best: true },
        ],
      },
    },
    {
      kind: 'callout',
      tone: 'remember',
      text: 'When something truly matters, don\'t cut it to zero. Find the version that honours it without overpaying.',
    },
  ],
  apply: {
    scenario: 'The wedding outfit question.',
    items: [
      {
        kind: 'typeAnswer',
        prompt: 'Full pack $850; Ada\'s version $550. How much does she save?',
        answers: ['300', '$300'],
        placeholder: 'A number',
      },
      {
        kind: 'mcq',
        prompt: 'Why not just skip the wedding outfit to save $850?',
        options: [
          { text: 'It\'s illegal to skip', why: 'It\'s about her values.' },
          { text: 'She has plenty of money', why: 'She needs every dollar for Mexico.' },
          { text: 'Family is one of her deepest values; missing out costs something money can\'t fix' },
        ],
        answer: 2,
      },
      {
        kind: 'matchPairs',
        prompt: 'Match each part to its cost.',
        pairs: [
          ['Fabric only', '$400'],
          ['Naomi\'s tailor friend', '$150'],
          ['Ada\'s own headpiece', '$0'],
          ['The aunt\'s full pack', '$850'],
        ],
      },
      {
        kind: 'sortGroups',
        prompt: 'For Ada: matters a lot, or matters little?',
        groups: ['Matters a lot', 'Matters little'],
        items: [
          { text: 'Being part of family celebrations', group: 0 },
          { text: 'Using the aunt\'s chosen tailor', group: 1 },
          { text: 'Growing as a designer', group: 0 },
          { text: 'A gym she never visits', group: 1 },
        ],
      },
      {
        kind: 'chatReply',
        from: 'ada',
        message: 'Mum, I\'m getting the wedding outfit fabric but sewing with Naomi\'s tailor. I\'m saving for Mexico. Is that okay?',
        prompt: 'Why is this a good message?',
        options: [
          { text: 'It\'s rude', why: 'It\'s respectful and honest.' },
          { text: 'It honours the family, explains the reason briefly, and asks rather than hides' },
          { text: 'It\'s too long', why: 'Short and clear.' },
        ],
        answer: 1,
      },
      {
        kind: 'fillBlank',
        prompt: 'The rule.',
        template: 'When something truly matters, don\'t cut it to [[1]]. Find the version that honours it without [[2]].',
        blanks: [['zero'], ['overpaying']],
        distractors: ['half', 'friends'],
      },
      {
        kind: 'findBug',
        prompt: 'Which thought treats family like a gym membership?',
        lines: [
          'Family matters a lot to me.',
          'I\'ll find a cheaper way to take part.',
          'It\'s just spending, so I\'ll cancel it like the gym.',
        ],
        bug: 2,
        fix: 'It\'s a value, so I\'ll honour it in a smarter way.',
        explanation: 'Some spending is about who you are. Cut the overpaying, not the value.',
      },
      {
        kind: 'mcq',
        prompt: 'How did Naomi help?',
        options: [
          { text: 'She knew the real costs and a cheaper tailor: insider knowledge' },
          { text: 'She paid for it', why: 'She shared knowledge, not money.' },
          { text: 'She told Ada to skip it', why: 'She found a better version.' },
        ],
        answer: 0,
      },
      {
        kind: 'typeAnswer',
        prompt: 'Ada\'s Mexico saving is $850 a month. How much of one month does the $550 wedding outfit use?',
        answers: ['550', '$550'],
        placeholder: 'A number',
      },
      {
        kind: 'orderLines',
        prompt: 'Order how Ada handled the wedding outfit.',
        lines: ['Notice it matters to her', 'Find the real costs', 'Choose a cheaper version', 'Tell Mum honestly', 'Pay on time'],
      },
    ],
  },
  reflect: {
    prompt: 'What spending matters to you because of family, culture or community? Is there a version that honours it for less?',
    starters: ['What matters:...', 'A cheaper version:...'],
  },
  deepen: {
    title: 'Dressing alike and belonging',
    summary: 'In Nigeria, aso-ebi (matching fabric worn by family and friends at weddings and celebrations) is about belonging and honouring the people you love. Many cultures have something similar. Money advice that ignores these things doesn\'t fit real life.',
  },
  notes: 'Wedding outfit costs (fictional): pack $850; fabric $400 + tailor $150 = $550. Paid as a one-off from this month\'s saving (Ch5 reconciliation adds a freelance gig). Mum\'s reply narrated.',
};

export default lesson;
