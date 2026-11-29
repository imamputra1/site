// src/lib/taxonomy.ts

export const TOPICS = [
  { slug: 'teknologi',        label: 'Teknologi' },
  { slug: 'sains',            label: 'Sains & Alam' },
  { slug: 'sosial-humaniora', label: 'Sosial & Humaniora' },
  { slug: 'ekonomi-bisnis',   label: 'Ekonomi & Bisnis' },
  { slug: 'hukum-politik',    label: 'Hukum & Politik' },
  { slug: 'pendidikan',       label: 'Pendidikan' }
] as const;

export type TopicSlug = (typeof TOPICS)[number]['slug'];

// Slug subtopik unik secara global (aman dipakai di URL tanpa prefix topik).
export const SUBTOPICS = [
  // Teknologi
  { slug: 'software',            label: 'Software & Pemrograman',   topic: 'teknologi' },
  { slug: 'data-ai',             label: 'Data & AI',                topic: 'teknologi' },
  { slug: 'infrastruktur-it',    label: 'Infrastruktur & Keamanan', topic: 'teknologi' },
  { slug: 'produk-digital',      label: 'Produk Digital',           topic: 'teknologi' },
  { slug: 'teknologi-lainnya',   label: 'Lainnya',                  topic: 'teknologi' },
  // Sains & Alam
  { slug: 'biologi-evolusi',     label: 'Biologi & Evolusi',        topic: 'sains' },
  { slug: 'lingkungan-ekologi',  label: 'Lingkungan & Ekologi',     topic: 'sains' },
  { slug: 'fisika-kimia-mat',    label: 'Fisika, Kimia & Matematika', topic: 'sains' },
  { slug: 'bumi-antariksa',      label: 'Bumi & Antariksa',         topic: 'sains' },
  { slug: 'sains-lainnya',       label: 'Lainnya',                  topic: 'sains' },
  // Sosial & Humaniora
  { slug: 'filsafat',            label: 'Filsafat & Etika',         topic: 'sosial-humaniora' },
  { slug: 'sejarah',             label: 'Sejarah',                  topic: 'sosial-humaniora' },
  { slug: 'budaya-masyarakat',   label: 'Budaya & Masyarakat',      topic: 'sosial-humaniora' },
  { slug: 'bahasa-sastra-seni',  label: 'Bahasa, Sastra & Seni',    topic: 'sosial-humaniora' },
  { slug: 'sosial-lainnya',      label: 'Lainnya',                  topic: 'sosial-humaniora' },
  // Ekonomi & Bisnis
  { slug: 'ekonomi',             label: 'Ekonomi',                  topic: 'ekonomi-bisnis' },
  { slug: 'keuangan',            label: 'Keuangan',                 topic: 'ekonomi-bisnis' },
  { slug: 'manajemen-bisnis',    label: 'Manajemen & Bisnis',       topic: 'ekonomi-bisnis' },
  { slug: 'ketenagakerjaan',     label: 'Ketenagakerjaan',          topic: 'ekonomi-bisnis' },
  { slug: 'ekonomi-lainnya',     label: 'Lainnya',                  topic: 'ekonomi-bisnis' },
  // Hukum & Politik
  { slug: 'kebijakan-publik',    label: 'Kebijakan Publik',         topic: 'hukum-politik' },
  { slug: 'hukum',               label: 'Hukum',                    topic: 'hukum-politik' },
  { slug: 'politik-pemerintahan',label: 'Politik & Pemerintahan',   topic: 'hukum-politik' },
  { slug: 'hubungan-internasional', label: 'Hubungan Internasional', topic: 'hukum-politik' },
  { slug: 'hukum-politik-lainnya', label: 'Lainnya',                topic: 'hukum-politik' },
  // Pendidikan
  { slug: 'pembelajaran',        label: 'Pembelajaran & Pengajaran', topic: 'pendidikan' },
  { slug: 'sistem-pendidikan',   label: 'Sistem & Kebijakan Pendidikan', topic: 'pendidikan' },
  { slug: 'kampus-riset',        label: 'Kampus & Dunia Riset',     topic: 'pendidikan' },
  { slug: 'pendidikan-lainnya',  label: 'Lainnya',                  topic: 'pendidikan' }
] as const satisfies readonly { slug: string; label: string; topic: TopicSlug }[];

export type SubtopicSlug = (typeof SUBTOPICS)[number]['slug'];

export const subtopicsOf = (topic: TopicSlug) =>
  SUBTOPICS.filter((s) => s.topic === topic);

// Validasi: subtopik harus milik topik yang dipilih.
export const isValidPair = (topic: string, subtopic: string) =>
  SUBTOPICS.some((s) => s.slug === subtopic && s.topic === topic);

export const FORMATS = [
  { slug: 'feature',     label: 'Feature',     desc: 'Cerita manusia, profil, atau tren, ditulis naratif.' },
  { slug: 'penjelas',    label: 'Penjelas',    desc: 'Menjelaskan konsep atau sains tanpa jargon menggantung.' },
  { slug: 'panduan',     label: 'Panduan',     desc: 'Langkah praktis.' },
  { slug: 'esai',        label: 'Esai',        desc: 'Satu ide dibedah dalam.' },
  { slug: 'opini',       label: 'Opini',       desc: 'Sikap jelas terhadap satu isu.' },
  { slug: 'investigasi', label: 'Investigasi', desc: 'Klaim diverifikasi dengan dokumen atau data.' },
  { slug: 'kajian',      label: 'Kajian',      desc: 'Policy brief, white paper, tinjauan pustaka.' },
  { slug: 'riset',       label: 'Riset',       desc: 'Artikel ilmiah, makalah konferensi, bab disertasi.' }
] as const;

export type FormatSlug = (typeof FORMATS)[number]['slug'];

export const CONTENT_TYPES = [
  { slug: 'article', label: 'Tulisan' },
  { slug: 'book',    label: 'Library' },
  { slug: 'project', label: 'Proyek' }
] as const;

export type ContentTypeSlug = (typeof CONTENT_TYPES)[number]['slug'];

// Tag bebas, tapi selalu dinormalisasi sebelum disimpan
export const normalizeTag = (t: string) =>
  t.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
   .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
