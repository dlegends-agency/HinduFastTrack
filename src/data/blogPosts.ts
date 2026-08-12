export interface BlogSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface BlogPost {
  slug: string
  tag: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  readTime: string
  date: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-is-ekadashi-and-how-to-observe-it',
    tag: 'Vrat Basics',
    title: 'What Is Ekadashi and How to Observe It',
    excerpt:
      'Ekadashi is one of the most important Hindu fasting days. Learn what it means, why it is observed, and how to keep the vrat with clarity.',
    image: '/images/blog/ekadashi.png',
    imageAlt: 'Lit diyas and marigold petals in soft purple light',
    readTime: '6 min read',
    date: 'July 18, 2026',
    sections: [
      {
        heading: 'Why Ekadashi Matters',
        paragraphs: [
          'Ekadashi falls on the eleventh lunar day of each fortnight in the Hindu calendar. Devotees observe it as a day of fasting, prayer, and inner restraint dedicated especially to Lord Vishnu.',
          'Beyond ritual, many people treat Ekadashi as a reset — a pause from routine eating and a chance to focus on devotion, reflection, and self-discipline.',
        ],
      },
      {
        heading: 'Common Ways to Observe the Fast',
        paragraphs: [
          'Observance varies by family tradition and personal capacity. Some keep a strict nirjala fast, while others follow phalahar rules with fruits, milk, and permitted foods.',
        ],
        list: [
          'Begin with a sankalp at sunrise when possible',
          'Avoid grains, pulses, and onion/garlic if following traditional rules',
          'Spend time in prayer, japa, or quiet reading',
          'Break the fast only during the correct parana window',
        ],
      },
      {
        heading: 'Stay Consistent Without Guesswork',
        paragraphs: [
          'The hardest part for many people is remembering dates and knowing what type of fast applies. A clear calendar and reminders help you prepare the night before and observe with calm intention.',
        ],
      },
    ],
  },
  {
    slug: 'nirjala-vs-phalahar-which-fast-is-right',
    tag: 'Fast Types',
    title: 'Nirjala vs Phalahar — Which Fast Is Right for You?',
    excerpt:
      'Not every vrat asks for the same level of austerity. Compare nirjala, phalahar, and partial fasts so you can choose wisely.',
    image: '/images/blog/phalahar.png',
    imageAlt: 'Fruits, milk, and coconut arranged for a phalahar fast',
    readTime: '5 min read',
    date: 'July 10, 2026',
    sections: [
      {
        heading: 'Nirjala — The Strictest Form',
        paragraphs: [
          'Nirjala means fasting without food or water until parana. It is considered a high form of austerity and is usually chosen for special Ekadashi days or by experienced observers who feel prepared.',
        ],
      },
      {
        heading: 'Phalahar — Fruit and Dairy Based',
        paragraphs: [
          'Phalahar allows fruits, milk, curd, nuts, and certain root-based foods while avoiding grains and pulses. It is often more sustainable for working days and family routines.',
          'Many households also use sendha namak instead of regular salt during these fasts.',
        ],
      },
      {
        heading: 'How to Choose',
        paragraphs: [
          'Choose the form that matches your health, tradition, and sincerity. A mindful phalahar observed well is more meaningful than a strict fast kept with distress.',
        ],
        list: [
          'Beginners: start with phalahar or a partial fast',
          'Experienced devotees: nirjala on key Ekadashis if suitable',
          'Always consider health conditions and family custom',
          'Prepare permitted foods the evening before',
        ],
      },
    ],
  },
  {
    slug: 'navratri-fasting-guide-for-busy-devotees',
    tag: 'Festivals',
    title: 'Navratri Fasting Guide for Busy Devotees',
    excerpt:
      'Nine nights of devotion do not have to feel overwhelming. A practical guide to keeping Navratri with balance and intention.',
    image: '/images/blog/navratri.png',
    imageAlt: 'Temple silhouette under a crescent moon at dusk',
    readTime: '7 min read',
    date: 'June 28, 2026',
    sections: [
      {
        heading: 'What Navratri Asks of You',
        paragraphs: [
          'Navratri is a nine-night festival honoring the Divine Mother. Many people fast, pray, and simplify daily life across the celebration.',
          'Because it lasts several days, pacing yourself matters more than perfection on day one.',
        ],
      },
      {
        heading: 'A Practical Rhythm',
        paragraphs: [
          'Keep a simple plan: decide your fast type early, prepare a short list of permitted meals, and set prayer times you can actually keep.',
        ],
        list: [
          'Choose one consistent fast style for the nine days',
          'Stock fruits, dairy, and vrat-friendly staples ahead of time',
          'Keep evening aarti or japa short but regular',
          'Rest when needed — devotion includes care for the body',
        ],
      },
      {
        heading: 'Finish Strong',
        paragraphs: [
          'As Navratri closes, many devotees end with special prayers and a gentle return to regular meals. Tracking each day helps you stay present instead of rushing through the festival.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-take-sankalp-before-a-vrat',
    tag: 'Practice',
    title: 'How to Take Sankalp Before a Vrat',
    excerpt:
      'Sankalp is the quiet beginning of a fast — the moment intention becomes commitment. Here is a simple way to do it.',
    image: '/images/blog/sankalp.png',
    imageAlt: 'Rudraksha beads and a brass Om symbol with incense smoke',
    readTime: '4 min read',
    date: 'June 14, 2026',
    sections: [
      {
        heading: 'What Sankalp Means',
        paragraphs: [
          'Sankalp is a resolve. Before many vrats, devotees state their purpose, the day being observed, and the form of fasting they will keep.',
          'It turns a dietary restriction into a conscious spiritual act.',
        ],
      },
      {
        heading: 'A Simple Morning Approach',
        paragraphs: [
          'You do not need a long ritual. Sit quietly at sunrise or before your day begins, light a diya if you can, and speak your intention clearly.',
        ],
        list: [
          'Name the vrat you are observing',
          'State the fast type you will follow',
          'Offer the day to your chosen deity or higher purpose',
          'Ask for strength to complete it with sincerity',
        ],
      },
      {
        heading: 'Keep the Intention Alive',
        paragraphs: [
          'Reminders through the day help you return to that morning resolve — especially at sandhya, when many people pause for evening prayer.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-parana-when-to-break-your-fast',
    tag: 'Timing',
    title: 'Understanding Parana: When to Break Your Fast',
    excerpt:
      'Breaking a vrat too early or too late can leave devotees unsure. Learn what parana means and how to approach the window calmly.',
    image: '/images/blog/parana.png',
    imageAlt: 'Meditation space with a lit diya and soft morning light',
    readTime: '5 min read',
    date: 'May 30, 2026',
    sections: [
      {
        heading: 'What Parana Is',
        paragraphs: [
          'Parana is the time when a fast is broken. For many vrats, this is after sunrise or after a specific tithi ends, depending on the tradition and the day.',
          'Knowing the window in advance prevents last-minute confusion.',
        ],
      },
      {
        heading: 'Why Timing Matters',
        paragraphs: [
          'Traditional guidance often asks devotees not to break the fast before the proper time, and not to delay too long after the window opens.',
          'If your local calendar differs from another region, follow the guidance that matches your location and family custom.',
        ],
      },
      {
        heading: 'Break the Fast Gently',
        paragraphs: [
          'Start with water, fruit, or a light traditional meal rather than a heavy feast. The goal is to complete the vrat with care, not rush into excess.',
        ],
        list: [
          'Check the parana window the night before',
          'Prepare a light first meal in advance',
          'Offer gratitude before eating',
          'Ease back into regular food through the day',
        ],
      },
    ],
  },
  {
    slug: 'hindu-lunar-calendar-basics-for-vrat-days',
    tag: 'Calendar',
    title: 'Hindu Lunar Calendar Basics for Vrat Days',
    excerpt:
      'Tithis, pakshas, and moon phases shape the Hindu fasting calendar. A clear primer for anyone tracking sacred days.',
    image: '/images/blog/lunar.png',
    imageAlt: 'Glowing moon phases in a deep purple night sky',
    readTime: '6 min read',
    date: 'May 16, 2026',
    sections: [
      {
        heading: 'The Lunar Rhythm',
        paragraphs: [
          'Hindu fasting days follow the lunar calendar more than the solar one. A month is divided into the bright fortnight (Shukla Paksha) and the dark fortnight (Krishna Paksha).',
          'Each day is a tithi, and important vrats often fall on specific tithis such as Ekadashi or Pradosh.',
        ],
      },
      {
        heading: 'Why Dates Seem to Move',
        paragraphs: [
          'Because the lunar cycle does not match the Gregorian calendar exactly, the same vrat can fall on different English dates each year.',
          'This is why a dedicated vrat calendar is more reliable than trying to memorize fixed monthly dates.',
        ],
      },
      {
        heading: 'Build a Calm Practice',
        paragraphs: [
          'When you understand the lunar pattern, planning becomes easier. You can look ahead to upcoming Ekadashis, festival fasts, and parana windows without scrambling.',
        ],
        list: [
          'Track upcoming tithis for the month',
          'Note fast type and parana time for each vrat',
          'Set reminders one day before major fasts',
          'Review your streak to stay consistent over the year',
        ],
      },
    ],
  },
]

export function getPostBySlug(slug: string | undefined): BlogPost | undefined {
  if (!slug) return undefined
  return blogPosts.find((post) => post.slug === slug)
}
