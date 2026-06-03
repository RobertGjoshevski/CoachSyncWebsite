export const siteConfig = {
  name: 'CoachSync',
  tagline: 'Training, nutrition, and coach collaboration in sync.',
  description:
    'CoachSync helps athletes and coaches plan smarter, track daily progress, log nutrition, review health and body composition data, and stay connected through AI-assisted workflows.',
  url: 'https://coachsync.rgsoft.org',
  supportEmail: 'support@rgsoft.org',
  company: 'RG Soft',
  appStoreUrl: '',
  playStoreUrl: '',
} as const;

export const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'For Athletes', href: '/#for-athletes' },
  { label: 'For Coaches', href: '/#for-coaches' },
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
] as const;

export const footerLinks = [
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms of Use', href: '/terms/' },
  { label: 'Support / Contact', href: '/support/' },
  { label: 'Delete Account', href: '/delete-account/' },
] as const;
