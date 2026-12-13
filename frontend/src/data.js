export const navItems = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'General Dentistry', href: '/services/general-dentistry' },
      { label: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
      { label: 'Pediatric Dentistry', href: '/services/pediatric-dentistry' },
      { label: 'Restorative Dentistry', href: '/services/restorative-dentistry' },
      { label: 'Preventive Dentistry', href: '/services/preventive-dentistry' },
      { label: 'Orthodontics', href: '/services/orthodontics' },
      { label: 'All Services', href: '/services' },
    ],
  },
  { label: 'Dentists', href: '/dentists' },
  {
    label: 'Pages',
    href: '#',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Testimonials', href: '/testimonials' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const services = [
  {
    slug: 'general-dentistry',
    icon: '/images/icons/tooth-1.png',
    title: 'General Dentistry',
    text: 'Complete oral care for every smile with cleanings, exams, and more.',
  },
  {
    slug: 'cosmetic-dentistry',
    icon: '/images/icons/tooth-2.png',
    title: 'Cosmetic Dentistry',
    text: 'Enhance your smile\u2019s beauty with whitening, veneers, and more.',
  },
  {
    slug: 'pediatric-dentistry',
    icon: '/images/icons/tooth-3.png',
    title: 'Pediatric Dentistry',
    text: 'Gentle and fun dental care for kids to grow healthy, happy smiles.',
  },
  {
    slug: 'restorative-dentistry',
    icon: '/images/icons/tooth-4.png',
    title: 'Restorative Dentistry',
    text: 'Repair and restore your teeth for lasting comfort and function.',
  },
  {
    slug: 'preventive-dentistry',
    icon: '/images/icons/tooth-1.png',
    title: 'Preventive Dentistry',
    text: 'Prevent problems before they start with our comprehensive care.',
  },
  {
    slug: 'orthodontics',
    icon: '/images/icons/tooth-2.png',
    title: 'Orthodontics',
    text: 'Straighten your teeth and correct your bite with modern solutions.',
  },
]

export const team = [
  { img: '/images/team/1.webp', name: 'Dr. Sarah Bennett', role: 'Lead Dentist' },
  { img: '/images/team/2.webp', name: 'Dr. Maya Lin', role: 'Cosmetic Dentist' },
  { img: '/images/team/3.webp', name: 'Dr. Michael Reyes', role: 'Pediatric Specialist' },
  { img: '/images/team/4.webp', name: 'Dr. James Carter', role: 'Dental Hygienist' },
]

export const dentists = [
  {
    ...team[0],
    qualification: 'Doctor of Dental Surgery (DDS), New York University College of Dentistry',
    certifications: ['Certified in Invisalign Provider', 'Advanced Cardiac Life Support (ACLS)'],
    awards: [
      '\u201cTop Dentist in Manhattan\u201d \u2013 New York Dental Journal (2022)',
      'American Academy of Cosmetic Dentistry Excellence Award (2021)',
    ],
  },
  {
    ...team[1],
    qualification:
      'Doctor of Medicine in Dentistry (DMD), University of Pennsylvania School of Dental Medicine',
    certifications: ['Board Certified by the American Board of Periodontology', 'Sedation Dentistry Certified'],
    awards: [
      'Best Periodontist \u2013 Pennsylvania Dental Association (2023)',
      'Clinical Research Award \u2013 American Dental Association (2020)',
    ],
  },
  {
    ...team[2],
    qualification:
      'Bachelor of Dental Surgery (BDS), University of Mumbai; Master of Dental Surgery (MDS) in Orthodontics',
    certifications: ['Invisalign Platinum Provider', 'Certified in Digital Smile Design'],
    awards: [
      'National Orthodontics Innovation Award (India, 2021)',
      'Excellence in Dental Practice \u2013 Indian Dental Association (2022)',
    ],
  },
  {
    ...team[3],
    qualification: 'DDS, University of Michigan; MS in Prosthodontics',
    certifications: ['Board Certified Prosthodontist', 'Laser Dentistry Certified (ALD)'],
    awards: [
      'American College of Prosthodontists Educator of the Year (2020)',
      'International Smile Makeover Award (2023)',
    ],
  },
]

export const stats = [
  { to: 10000, label: 'Happy Patients' },
  { to: 2500, label: 'Teeth Whitened' },
  { to: 800, label: 'Dental Implants' },
  { to: 15, label: 'Years of Experience' },
]

export const faqs = [
  {
    q: 'How often should I visit the dentist?',
    a: 'It\u2019s recommended to see your dentist every 6 months for a routine check-up and cleaning, unless advised otherwise.',
  },
  {
    q: 'What should I do in a dental emergency?',
    a: 'Call our office immediately. We offer same-day emergency care for issues like severe pain, broken teeth, or swelling.',
  },
  {
    q: 'Do you offer services for kids?',
    a: 'Absolutely! We provide gentle, friendly pediatric dental care for children of all ages.',
  },
  {
    q: 'What are my options for replacing missing teeth?',
    a: 'We offer dental implants, bridges, and dentures depending on your needs and preferences.',
  },
  {
    q: 'Is teeth whitening safe?',
    a: 'Yes, when performed by a dental professional, teeth whitening is safe and effective with long-lasting results.',
  },
]

export const testimonials = [
  {
    img: '/images/testimonial/1.webp',
    name: 'Michael S.',
    quote:
      'I\u2019ve always been nervous about dental visits, but the staff made me feel completely comfortable. Their gentle care and attention to detail truly stand out.',
  },
  {
    img: '/images/testimonial/2.webp',
    name: 'Robert L.',
    quote:
      'My family and I have been coming here for years. The service is exceptional, and the team always goes the extra mile to make sure we\u2019re happy and well taken care of.',
  },
  {
    img: '/images/testimonial/3.webp',
    name: 'Jake M.',
    quote:
      'I came in for a whitening treatment and left with a brand new level of confidence. The results were amazing, and the staff made it such a relaxing experience.',
  },
  {
    img: '/images/testimonial/4.webp',
    name: 'Alex P.',
    quote:
      'They\u2019re professional, friendly, and genuinely care about your dental health. I trust them completely and recommend them to anyone looking for great care.',
  },
  {
    img: '/images/testimonial/5.webp',
    name: 'Carlos R.',
    quote:
      'Hands down the best dental experience I\u2019ve ever had. Everything from scheduling to treatment was smooth, comfortable, and handled with a personal touch.',
  },
  {
    img: '/images/testimonial/6.webp',
    name: 'Edward B.',
    quote:
      'I\u2019ve never felt more comfortable at a dentist\u2019s office. The team is so kind, professional, and thorough. They always explain everything in detail, and I leave with a smile every time!',
  },
  {
    img: '/images/testimonial/7.webp',
    name: 'Daniel H.',
    quote:
      'My experience here has been wonderful! The staff is friendly, the office is spotless, and the care is top-notch. I always feel relaxed, and my teeth have never looked better!',
  },
  {
    img: '/images/testimonial/8.webp',
    name: 'Bryan G.',
    quote:
      'From the moment I walked in, I felt at ease. The staff made me feel like family, and the care I received was exceptional. I\u2019m so happy with my smile\u2014thank you for everything!',
  },
]
