import type { Lang } from "./content";

export type Segment = "hotel" | "restaurant" | "spa";

type Localized = Record<Lang, string>;

export type ProblemSolution = {
  id: string;
  segment: Segment;
  index: string;
  problem: Localized;
  impact: Localized;
  solutionTitle: Localized;
  solution: Localized;
  outcome: Localized;
};

export const problemSegments: Array<{
  id: Segment;
  label: Localized;
}> = [
  {
    id: "hotel",
    label: { id: "Hotel", en: "Hotels" },
  },
  {
    id: "restaurant",
    label: { id: "Restoran", en: "Restaurants" },
  },
  {
    id: "spa",
    label: { id: "Spa", en: "Spas" },
  },
];

export const problemSolutions: ProblemSolution[] = [
  {
    id: "hotel-delay",
    segment: "hotel",
    index: "01",
    problem: {
      id: "Linen belum kembali saat kamar mulai turnover",
      en: "Linen is not back when rooms start turning over",
    },
    impact: {
      id: "Housekeeping menunggu. Room release dan pengalaman tamu ikut terdampak.",
      en: "Housekeeping waits. Room release and guest experience are affected.",
    },
    solutionTitle: {
      id: "Fixed slot + kapasitas buffer",
      en: "Fixed slots + capacity buffer",
    },
    solution: {
      id: "Jadwal pickup dan delivery disusun mengikuti ritme housekeeping, bukan mengikuti antrean laundry retail.",
      en: "Pickup and delivery schedules follow your housekeeping rhythm, not a retail laundry queue.",
    },
    outcome: {
      id: "Linen lebih siap sebelum shift dimulai",
      en: "Linen is ready earlier before the shift begins",
    },
  },
  {
    id: "hotel-consistency",
    segment: "hotel",
    index: "02",
    problem: {
      id: "Linen kembali bersih, tetapi hasilnya tidak konsisten",
      en: "Linen comes back clean, but results are inconsistent",
    },
    impact: {
      id: "Housekeeping harus sortir ulang dan noda berulang menghabiskan waktu supervisor.",
      en: "Housekeeping has to re-sort, while recurring stains consume supervisor time.",
    },
    solutionTitle: {
      id: "SOP sortir + QC per batch",
      en: "Sorting SOP + batch QC",
    },
    solution: {
      id: "Linen dipisah berdasarkan jenis dan tingkat kotoran, lalu melewati inspeksi visual sebelum packing.",
      en: "Linen is separated by type and soil level, then visually inspected before packing.",
    },
    outcome: {
      id: "Lebih sedikit rework di back-of-house",
      en: "Less rework in the back-of-house",
    },
  },
  {
    id: "hotel-peak",
    segment: "hotel",
    index: "03",
    problem: {
      id: "Occupancy naik, vendor lama kewalahan",
      en: "Occupancy rises and the existing vendor gets overwhelmed",
    },
    impact: {
      id: "Peak season, event, atau long weekend membuat kebutuhan linen melonjak tiba-tiba.",
      en: "Peak season, events, or long weekends create sudden linen volume spikes.",
    },
    solutionTitle: {
      id: "Capacity planning sebelum peak season",
      en: "Capacity planning before peak season",
    },
    solution: {
      id: "Volume forecast dibahas di awal sehingga slot, armada, dan kapasitas dapat disiapkan sebelum demand naik.",
      en: "We discuss volume forecasts early so slots, fleet, and capacity are ready before demand rises.",
    },
    outcome: {
      id: "Operasional tetap punya ruang bernapas",
      en: "Operations keep room to breathe",
    },
  },
  {
    id: "restaurant-turnaround",
    segment: "restaurant",
    index: "01",
    problem: {
      id: "Seragam dan apron menumpuk antar shift",
      en: "Uniforms and aprons pile up between shifts",
    },
    impact: {
      id: "Staf harus memakai cadangan yang terbatas atau operasional dimulai dengan item yang belum ideal.",
      en: "Staff rely on limited backups or operations start with less-than-ideal items.",
    },
    solutionTitle: {
      id: "Turnaround sesuai ritme dapur",
      en: "Turnaround built around the kitchen rhythm",
    },
    solution: {
      id: "Pickup berkala dan proses prioritas disesuaikan dengan pergantian shift serta jam operasional restoran.",
      en: "Periodic pickup and priority processing are aligned with shift changes and restaurant hours.",
    },
    outcome: {
      id: "Seragam siap pakai untuk setiap service",
      en: "Uniforms ready for every service",
    },
  },
  {
    id: "restaurant-stain",
    segment: "restaurant",
    index: "02",
    problem: {
      id: "Noda minyak dan saus terus kembali",
      en: "Oil and sauce stains keep coming back",
    },
    impact: {
      id: "Tampilan seragam dan linen meja turun, sementara tim harus melakukan pre-treatment sendiri.",
      en: "Uniform and table-linen appearance drops while the team has to pre-treat stains themselves.",
    },
    solutionTitle: {
      id: "Alur stain treatment khusus dapur",
      en: "Dedicated kitchen stain-treatment flow",
    },
    solution: {
      id: "Noda dipetakan berdasarkan jenisnya dan diproses dengan formula yang tepat sebelum wash utama.",
      en: "Stains are mapped by type and treated with the right formula before the main wash.",
    },
    outcome: {
      id: "Tim restoran fokus melayani tamu",
      en: "The restaurant team stays focused on guests",
    },
  },
  {
    id: "restaurant-cost",
    segment: "restaurant",
    index: "03",
    problem: {
      id: "Biaya laundry sulit diprediksi setiap bulan",
      en: "Monthly laundry costs are hard to predict",
    },
    impact: {
      id: "Pengeluaran terasa bocor karena volume, item, dan frekuensi tidak terdokumentasi dengan rapi.",
      en: "Spending feels leaky because volume, items, and frequency are not properly documented.",
    },
    solutionTitle: {
      id: "Laporan konsumsi yang transparan",
      en: "Transparent usage reporting",
    },
    solution: {
      id: "Berat dan frekuensi cuci dirangkum secara berkala agar owner atau operational manager punya dasar budgeting.",
      en: "Wash weight and frequency are summarized periodically so owners and operations managers can budget clearly.",
    },
    outcome: {
      id: "Budget lebih mudah dikendalikan",
      en: "Budgets are easier to control",
    },
  },
  {
    id: "spa-delicate",
    segment: "spa",
    index: "01",
    problem: {
      id: "Jubah dan kain premium cepat rusak",
      en: "Robes and premium fabrics wear out too quickly",
    },
    impact: {
      id: "Tekstur menjadi kasar, bentuk berubah, dan biaya replacement naik.",
      en: "Texture becomes rough, shape changes, and replacement costs rise.",
    },
    solutionTitle: {
      id: "Delicate care, bukan wash massal",
      en: "Delicate care, not mass washing",
    },
    solution: {
      id: "Material sensitif dipisah dan diproses dengan suhu, formula deterjen, serta finishing yang sesuai.",
      en: "Sensitive materials are separated and processed with the right temperature, detergent formula, and finish.",
    },
    outcome: {
      id: "Tekstil premium lebih awet",
      en: "Premium textiles last longer",
    },
  },
  {
    id: "spa-hygiene",
    segment: "spa",
    index: "02",
    problem: {
      id: "Tamu sensitif terhadap aroma dan rasa bersih",
      en: "Guests are sensitive to scent and the feeling of cleanliness",
    },
    impact: {
      id: "Sedikit saja bau apek atau residu deterjen dapat merusak pengalaman treatment.",
      en: "Even a hint of mustiness or detergent residue can damage the treatment experience.",
    },
    solutionTitle: {
      id: "Higienitas + finishing yang lembut",
      en: "Hygiene + a gentle finish",
    },
    solution: {
      id: "Program cuci dan pembilasan dikontrol untuk mengurangi residu, lalu linen dikemas rapi sebelum delivery.",
      en: "Wash and rinse programs are controlled to reduce residue, then linen is neatly packed before delivery.",
    },
    outcome: {
      id: "Kesan premium terasa sejak linen disentuh",
      en: "The premium feeling starts with the linen",
    },
  },
  {
    id: "spa-availability",
    segment: "spa",
    index: "03",
    problem: {
      id: "Handuk habis saat jadwal treatment padat",
      en: "Towels run low during a fully booked treatment schedule",
    },
    impact: {
      id: "Front desk harus mencari stok mendadak dan therapist kehilangan ritme pelayanan.",
      en: "Front desk scrambles for stock and therapists lose their service rhythm.",
    },
    solutionTitle: {
      id: "Forecast stok berdasarkan booking",
      en: "Stock forecasting around bookings",
    },
    solution: {
      id: "Frekuensi pickup dan buffer linen dibahas berdasarkan pola booking, weekend, dan high season spa.",
      en: "Pickup frequency and linen buffers are discussed around booking patterns, weekends, and spa high seasons.",
    },
    outcome: {
      id: "Treatment berjalan tanpa interupsi laundry",
      en: "Treatments run without laundry interruptions",
    },
  },
];

export function getProblems(segment: Segment) {
  return problemSolutions.filter((item) => item.segment === segment);
}
