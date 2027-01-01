export interface VratEntry {
  id: string
  name: string
  date: string
  month: number
  fastType: 'Phalahar' | 'Nirjala' | 'Partial' | 'Navratri'
  paksha?: string
  notes?: string
}

// Verified 2027 Ekadashi dates (IST / Smarta panchang, cross-checked against
// chantly.app, astronath.com, and samvat.in on 2026-12-30) and major 2027
// fasting festivals (jagannathhora.com and nidarshanavedh.com). Local sunrise
// and Vaishnava traditions can shift observance by one day outside India.
export const vratCalendar2027: VratEntry[] = [
  { id: '2027-jan-ek1', name: 'Saphala Ekadashi', date: '2027-01-03', month: 0, fastType: 'Phalahar', paksha: 'Pausha Krishna Paksha' },
  { id: '2027-jan-ms', name: 'Makar Sankranti', date: '2027-01-15', month: 0, fastType: 'Partial', notes: 'Solar transition into Makara' },
  { id: '2027-jan-ek2', name: 'Pausha Putrada Ekadashi', date: '2027-01-18', month: 0, fastType: 'Phalahar', paksha: 'Pausha Shukla Paksha' },

  { id: '2027-feb-ek1', name: 'Shattila Ekadashi', date: '2027-02-02', month: 1, fastType: 'Phalahar', paksha: 'Magha Krishna Paksha' },
  { id: '2027-feb-ek2', name: 'Jaya Ekadashi', date: '2027-02-17', month: 1, fastType: 'Phalahar', paksha: 'Magha Shukla Paksha' },

  { id: '2027-mar-ek1', name: 'Vijaya Ekadashi', date: '2027-03-04', month: 2, fastType: 'Phalahar', paksha: 'Phalguna Krishna Paksha' },
  { id: '2027-mar-mh', name: 'Maha Shivratri', date: '2027-03-06', month: 2, fastType: 'Nirjala', notes: 'Night vigil (Nishita Kaal puja)' },
  { id: '2027-mar-ek2', name: 'Amalaki Ekadashi', date: '2027-03-18', month: 2, fastType: 'Phalahar', paksha: 'Phalguna Shukla Paksha' },

  { id: '2027-apr-ek1', name: 'Papamochani Ekadashi', date: '2027-04-02', month: 3, fastType: 'Phalahar', paksha: 'Chaitra Krishna Paksha' },
  { id: '2027-apr-cn', name: 'Chaitra Navratri (Day 1)', date: '2027-04-07', month: 3, fastType: 'Navratri', notes: 'Nine-night spring observance begins (Ghatasthapana)' },
  { id: '2027-apr-rn', name: 'Rama Navami', date: '2027-04-15', month: 3, fastType: 'Phalahar', notes: 'Chaitra Navratri concludes' },
  { id: '2027-apr-ek2', name: 'Kamada Ekadashi', date: '2027-04-17', month: 3, fastType: 'Phalahar', paksha: 'Chaitra Shukla Paksha' },

  { id: '2027-may-ek1', name: 'Varuthini Ekadashi', date: '2027-05-02', month: 4, fastType: 'Phalahar', paksha: 'Vaishakha Krishna Paksha' },
  { id: '2027-may-ek2', name: 'Mohini Ekadashi', date: '2027-05-16', month: 4, fastType: 'Phalahar', paksha: 'Vaishakha Shukla Paksha' },

  { id: '2027-jun-ek1', name: 'Apara Ekadashi', date: '2027-06-01', month: 5, fastType: 'Phalahar', paksha: 'Jyeshtha Krishna Paksha' },
  { id: '2027-jun-ek2', name: 'Nirjala Ekadashi', date: '2027-06-14', month: 5, fastType: 'Nirjala', paksha: 'Jyeshtha Shukla Paksha', notes: 'Strict — no food or water until parana' },
  { id: '2027-jun-ek3', name: 'Yogini Ekadashi', date: '2027-06-30', month: 5, fastType: 'Phalahar', paksha: 'Ashadha Krishna Paksha' },

  { id: '2027-jul-ek1', name: 'Devshayani Ekadashi', date: '2027-07-14', month: 6, fastType: 'Phalahar', paksha: 'Ashadha Shukla Paksha', notes: 'Chaturmas begins' },
  { id: '2027-jul-gp', name: 'Guru Purnima', date: '2027-07-18', month: 6, fastType: 'Partial', notes: 'Ashadha Purnima observance' },
  { id: '2027-jul-ek2', name: 'Kamika Ekadashi', date: '2027-07-29', month: 6, fastType: 'Phalahar', paksha: 'Shravana Krishna Paksha' },

  { id: '2027-aug-ek1', name: 'Shravana Putrada Ekadashi', date: '2027-08-12', month: 7, fastType: 'Phalahar', paksha: 'Shravana Shukla Paksha' },
  { id: '2027-aug-jm', name: 'Krishna Janmashtami', date: '2027-08-24', month: 7, fastType: 'Phalahar', notes: 'Smarta Aug 24 · Vaishnava Aug 25 (midnight fast)' },
  { id: '2027-aug-ek2', name: 'Aja Ekadashi', date: '2027-08-28', month: 7, fastType: 'Phalahar', paksha: 'Bhadrapada Krishna Paksha' },

  { id: '2027-sep-ht', name: 'Hartalika Teej', date: '2027-09-03', month: 8, fastType: 'Nirjala', paksha: 'Bhadrapada Shukla Tritiya' },
  { id: '2027-sep-ek1', name: 'Parivartini Ekadashi', date: '2027-09-11', month: 8, fastType: 'Phalahar', paksha: 'Bhadrapada Shukla Paksha' },
  { id: '2027-sep-ek2', name: 'Indira Ekadashi', date: '2027-09-26', month: 8, fastType: 'Phalahar', paksha: 'Ashwina Krishna Paksha' },
  { id: '2027-sep-nav', name: 'Sharad Navratri (Day 1)', date: '2027-09-30', month: 8, fastType: 'Navratri', notes: 'Nine-night autumn observance begins' },

  { id: '2027-oct-vj', name: 'Vijayadashami / Dussehra', date: '2027-10-09', month: 9, fastType: 'Partial', notes: 'Sharad Navratri concludes' },
  { id: '2027-oct-ek1', name: 'Papankusha Ekadashi', date: '2027-10-11', month: 9, fastType: 'Phalahar', paksha: 'Ashwina Shukla Paksha' },
  { id: '2027-oct-kc', name: 'Karva Chauth', date: '2027-10-18', month: 9, fastType: 'Nirjala', notes: 'Moonrise parana' },
  { id: '2027-oct-ek2', name: 'Rama Ekadashi', date: '2027-10-25', month: 9, fastType: 'Phalahar', paksha: 'Kartika Krishna Paksha' },
  { id: '2027-oct-dh', name: 'Dhanteras', date: '2027-10-27', month: 9, fastType: 'Partial' },
  { id: '2027-oct-dp', name: 'Diwali / Lakshmi Puja', date: '2027-10-29', month: 9, fastType: 'Partial' },

  { id: '2027-nov-ek1', name: 'Devutthana Ekadashi', date: '2027-11-10', month: 10, fastType: 'Phalahar', paksha: 'Kartika Shukla Paksha', notes: 'Also observed as Prabodhini / Dev Uthani Ekadashi' },
  { id: '2027-nov-ek2', name: 'Utpanna Ekadashi', date: '2027-11-24', month: 10, fastType: 'Phalahar', paksha: 'Margashirsha Krishna Paksha' },

  { id: '2027-dec-ek1', name: 'Mokshada Ekadashi', date: '2027-12-09', month: 11, fastType: 'Phalahar', paksha: 'Margashirsha Shukla Paksha' },
  { id: '2027-dec-ek2', name: 'Saphala Ekadashi', date: '2027-12-23', month: 11, fastType: 'Phalahar', paksha: 'Pausha Krishna Paksha' },
]

export const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export function getDayOfMonth(isoDate: string): number {
  const parts = isoDate.split('-')
  return Number(parts[2] ?? 1)
}
