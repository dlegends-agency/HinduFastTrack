export interface VratEntry {
  id: string
  name: string
  date: string
  month: number
  fastType: string
  paksha?: string
  notes?: string
}

export const vratCalendar2026: VratEntry[] = [
  { id: 'jan-ek1', name: 'Pausha Putrada Ekadashi', date: '2026-01-15', month: 0, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
  { id: 'jan-pr', name: 'Pradosh Vrat', date: '2026-01-18', month: 0, fastType: 'Phalahar', paksha: 'Krishna Paksha' },
  { id: 'jan-ek2', name: 'Shattila Ekadashi', date: '2026-01-29', month: 0, fastType: 'Phalahar', paksha: 'Krishna Paksha' },
  { id: 'feb-mg', name: 'Mauni Amavasya', date: '2026-02-17', month: 1, fastType: 'Partial', notes: 'Silence observance' },
  { id: 'feb-ek', name: 'Vijaya Ekadashi', date: '2026-02-28', month: 1, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
  { id: 'mar-mh', name: 'Mahashivratri', date: '2026-03-15', month: 2, fastType: 'Nirjala', notes: 'Night vigil' },
  { id: 'mar-ek', name: 'Papmochani Ekadashi', date: '2026-03-29', month: 2, fastType: 'Phalahar', paksha: 'Krishna Paksha' },
  { id: 'apr-hk', name: 'Hartalika Teej', date: '2026-04-04', month: 3, fastType: 'Nirjala' },
  { id: 'apr-ek', name: 'Kamada Ekadashi', date: '2026-04-12', month: 3, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
  { id: 'may-ek', name: 'Varuthini Ekadashi', date: '2026-04-28', month: 4, fastType: 'Phalahar', paksha: 'Krishna Paksha' },
  { id: 'may-sk', name: 'Sankashti Chaturthi', date: '2026-05-06', month: 4, fastType: 'Partial' },
  { id: 'jun-ek', name: 'Nirjala Ekadashi', date: '2026-06-06', month: 5, fastType: 'Nirjala', paksha: 'Shukla Paksha', notes: 'Strict — no water' },
  { id: 'jul-gp', name: 'Guru Purnima', date: '2026-07-29', month: 6, fastType: 'Partial' },
  { id: 'aug-ek', name: 'Shravana Putrada Ekadashi', date: '2026-08-12', month: 7, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
  { id: 'aug-kc', name: 'Karva Chauth', date: '2026-08-27', month: 7, fastType: 'Nirjala', notes: 'Moonrise parana' },
  { id: 'sep-ek', name: 'Indira Ekadashi', date: '2026-09-08', month: 8, fastType: 'Phalahar', paksha: 'Krishna Paksha' },
  { id: 'sep-nav', name: 'Navratri (Day 1)', date: '2026-09-22', month: 8, fastType: 'Phalahar', notes: 'Nine-day observance begins' },
  { id: 'oct-vj', name: 'Vijay Dashami', date: '2026-10-01', month: 9, fastType: 'Partial', notes: 'Navratri concludes' },
  { id: 'oct-dh', name: 'Dhanteras', date: '2026-10-29', month: 9, fastType: 'Partial' },
  { id: 'nov-dp', name: 'Diwali / Lakshmi Puja', date: '2026-11-01', month: 10, fastType: 'Partial' },
  { id: 'nov-ek', name: 'Devutthana Ekadashi', date: '2026-11-20', month: 10, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
  { id: 'dec-ek', name: 'Mokshada Ekadashi', date: '2026-12-20', month: 11, fastType: 'Phalahar', paksha: 'Shukla Paksha' },
]

export const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
