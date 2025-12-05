export const SUBSCRIPTION_PLANS = {
  'just-mates': {
    id: 'just-mates',
    name: 'Just mates',
    price: 'Free',
    features: [
      'Bring your own GPS',
      'Mileage reporting to be done by you',
      'In-person key handover to guests',
    ],
  },
  'good-mates': {
    id: 'good-mates',
    name: 'Good mates',
    price: '$10/month',
    features: [
      'Primary GPS included',
      'Automated mileage calculations',
      'In-person key handover to guests',
    ],
  },
  'best-mates': {
    id: 'best-mates',
    name: 'Best mates',
    price: '$30/month',
    features: [
      'Keyless access technology',
      'Automated mileage calculations',
      'Remote handover to guests',
    ],
  },
} as const

export const STEPS = [
  'Location',
  'About',
  'Features',
  'Rules',
  'Pricing',
  'Promotion',
  'Pictures',
  'Insurance',
  'Subscription',
  'Device',
  'Easy Access',
] as const

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1440,
} as const

