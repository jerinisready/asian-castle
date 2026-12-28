import type { PrivacyContent } from './types'

/*
 * Food safety and packed food: general guidance for guests taking food away. It claims no certificate, temperature or
 * practice for this kitchen.
 */
export const foodSafety: PrivacyContent = {
  layout: 'steps',
  summary: ['Eat hot food soon after you get it.', 'Keeping it for later? Refrigerate within two hours.', 'Tell us about any allergy before you order.'],
  art: { kind: 'clock', steps: [{ icon: 'timer', title: 'Two hours', text: 'Into the fridge within two hours, sooner on a hot day.' }] },
  sections: [
    {
      icon: 'timer',
      title: 'Food you take away',
      intro: 'General guidance, for any cooked food:',
      items: [
        'Eat hot food soon after you get it.',
        'Do not leave it in a warm room or a parked car. In Sharjah’s heat it spoils quickly.',
        'If you will eat it later, refrigerate it within two hours, sooner on a hot day. Cool rice dishes and keep them cold.',
        'Reheat until it is steaming hot all the way through, and reheat it only once.',
        'If it smells, looks or tastes wrong, do not eat it.',
      ],
    },
    {
      icon: 'takeout_dining',
      title: 'Collecting your order',
      items: [
        'Collect at the time we confirm.',
        'Check the items before you leave.',
        'Carry curries and biryani upright and covered.',
      ],
    },
  ],
  allergen: {
    icon: 'health_and_safety',
    title: 'Allergens and cross-contact',
    text: 'Tell us about any allergy before you order. Ingredients and cooking equipment can come into contact in a kitchen, so we cannot promise that any dish is free of an allergen. If an allergy is severe, please speak to our team before choosing.',
    ask: 'Ask on WhatsApp',
    call: 'Call us',
  },
}
