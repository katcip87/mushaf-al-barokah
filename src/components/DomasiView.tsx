import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  HandHeart,
  HeartHandshake,
  Home,
  Images,
  Maximize2,
  Search,
  Wallet,
  X,
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { DonasiGallerySection, DonasiPublicConfig } from './DonasiGallerySection';
import { DEFAULT_QRIS_IMAGE, isValidHttpsImageUrl } from '../utils/galleryMedia';

const TARGET_RAB_PEMBANGUNAN = 665684000;
const ROWS_PER_PAGE = 15;

const PEMASUKAN_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0PbZGpmP46zhEaPFcueYKlMcgaMigCpLW7wYzbcxj7_K9cY1945fCJnAaOgqVNdO5sHxWYmovpau-/pub?output=csv';
const PENGELUARAN_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0PbZGpmP46zhEaPFcueYKlMcgaMigCpLW7wYzbcxj7_K9cY1945fCJnAaOgqVNdO5sHxWYmovpau-/pub?gid=1067549405&single=true&output=csv';
const KEBUTUHAN_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0PbZGpmP46zhEaPFcueYKlMcgaMigCpLW7wYzbcxj7_K9cY1945fCJnAaOgqVNdO5sHxWYmovpau-/pub?gid=827325385&single=true&output=csv';
const PROGRES_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0PbZGpmP46zhEaPFcueYKlMcgaMigCpLW7wYzbcxj7_K9cY1945fCJnAaOgqVNdO5sHxWYmovpau-/pub?gid=182096057&single=true&output=csv';

const BULAN_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const RAB_SECTIONS = [
  {
    title: 'I. Material & Alat',
    subtotal: '5.665.000',
    rows: [
      ['1.1', 'Gerobak Sorong (Angkong)', 'Unit', '3', '550.000', '1.650.000'],
      ['1.2', 'Sendok Semen, Kape, Skrap, Dll', 'Set', '7', '70.000', '490.000'],
      ['1.3', 'Kuas, Roll Cat, Amplas, Dll', 'Set', '5', '65.000', '325.000'],
      ['1.4', 'Bak & Pengki', 'Set', '5', '50.000', '250.000'],
      ['1.5', 'Ember Cor (Anti Pecah)', 'Pcs', '50', '15.000', '750.000'],
      ['1.6', 'Sekop & Cangkul', 'Set', '5', '150.000', '750.000'],
      ['1.7', 'Mesin Gerinda Tangan', 'Unit', '2', '450.000', '900.000'],
      ['1.8', 'Mata Gerinda (Potong Besi/Keramik)', 'Pcs', '20', '15.000', '300.000'],
      ['1.9', 'Benang Tukang & Selang Timbang', 'Ls', '1', '250.000', '250.000'],
    ],
  },
  {
    title: 'II. Fondasi, Dinding & Struktur',
    subtotal: '233.700.000',
    rows: [
      ['2.1', 'Batu Belah/Kali', 'Dump Truck', '7', '1.600.000', '11.200.000'],
      ['2.2', 'Pasir Urug', 'Dump Truck', '10', '1.300.000', '13.000.000'],
      ['2.3', 'Pasir Pasang & Cor', 'Dump Truck', '12', '2.800.000', '33.600.000'],
      ['2.4', 'Batu Split', 'Dump Truck', '5', '1.800.000', '9.000.000'],
      ['2.5', 'Bata Merah', 'Pcs', '22.000', '800', '17.600.000'],
      ['2.6', 'Semen Portland (50kg)', 'Sak', '600', '72.000', '43.200.000'],
      ['2.7', 'Besi Beton 8mm', 'Batang', '380', '45.000', '17.100.000'],
      ['2.8', 'Besi Beton 10mm', 'Batang', '180', '80.000', '14.400.000'],
      ['2.9', 'Besi Beton 12mm', 'Batang', '380', '115.000', '43.700.000'],
      ['2.10', 'Besi Beton 14mm', 'Batang', '60', '190.000', '11.400.000'],
      ['2.11', 'Kawat Bendrat (Tali Besi)', 'Kg', '50', '25.000', '1.250.000'],
      ['2.12', 'Paku Beton 5"-7"', 'Dus', '10', '50.000', '500.000'],
      ['2.13', 'Multiplex 1,8 mm', 'Lembar', '60', '250.000', '15.000.000'],
      ['2.14', 'Sewa Mesin Molen', 'Hari', '20', '75.000', '1.500.000'],
      ['2.15', 'Paku Campuran 3"-7"', 'Kg', '50', '25.000', '1.250.000'],
    ],
  },
  {
    title: 'III. Pekerjaan Dak Atap (Sistem Bondek)',
    subtotal: '44.300.000',
    rows: [
      ['3.1', 'Bondek', 'Lembar', '30', '650.000', '19.500.000'],
      ['3.2', 'Bamboo', 'Batang', '50', '13.000', '650.000'],
      ['3.3', 'Kayu Usuk "4x4"', 'm3', '1', '4.500.000', '4.500.000'],
      ['3.4', 'Plafon PVC "20cm x 6m"', 'Lembar', '150', '72.000', '10.800.000'],
      ['3.5', 'Hollow 4 x 4', 'Batang', '180', '25.000', '4.500.000'],
      ['3.6', 'Skrup', 'Dus', '10', '165.000', '1.650.000'],
      ['3.7', 'Lis PVC "6cm x 4m"', 'Batang', '60', '45.000', '2.700.000'],
    ],
  },
  {
    title: 'IV. Instalasi Air & Listrik',
    subtotal: '18.875.000',
    rows: [
      ['4.1', 'Kabel NYM 3x2,5mm (Induk)', 'Roll', '2', '950.000', '1.900.000'],
      ['4.2', 'Kabel NYM 2x1,5mm (Lampu)', 'Roll', '4', '650.000', '2.600.000'],
      ['4.3', 'Lampu LED Panel 12 Watt', 'Pcs', '24', '85.000', '2.040.000'],
      ['4.4', 'Saklar & Stop Kontak (Broco)', 'Pcs', '16', '35.000', '560.000'],
      ['4.5', 'T-Dus & Mangkokan', 'Set', '20', '10.000', '200.000'],
      ['4.6', 'Pipa Conduit (Lonceng Kabel)', 'Batang', '50', '15.000', '750.000'],
      ['4.7', 'Pompa Air Jet Pump', 'Unit', '1', '2.500.000', '2.500.000'],
      ['4.8', 'Toren Air (1000 Liter)', 'Unit', '1', '1.800.000', '1.800.000'],
      ['4.9', 'Pipa PVC AW 3/4 (Air Bersih)', 'Batang', '15', '65.000', '975.000'],
      ['4.10', 'Pipa PVC D 4" (Air Kotor)', 'Batang', '18', '160.000', '2.880.000'],
      ['4.11', 'Knee, T, Sok, V Sok, Dll', 'Set', '15', '150.000', '2.250.000'],
      ['4.12', 'Kran Air Wudu', 'Pcs', '12', '35.000', '420.000'],
    ],
  },
  {
    title: 'V. Kubah, Kusen & Finishing',
    subtotal: '183.615.000',
    rows: [
      ['5.1', 'Kubah Utama 4,5m x 4m (Stainless Steel)', 'Unit', '1', '120.000.000', '120.000.000'],
      ['5.3', 'Granit', 'Dus', '160', '200.000', '32.000.000'],
      ['5.4', 'Cat Tembok', 'Pail', '5', '850.000', '4.250.000'],
      ['5.5', 'Plamir', 'Pail', '2', '750.000', '1.500.000'],
      ['5.6', 'Kusen Pintu "120x200"', 'Lobang', '3', '750.000', '2.250.000'],
      ['5.7', 'Kusen Pintu "80x200"', 'Lobang', '2', '650.000', '1.300.000'],
      ['5.8', 'Daun Pintu "65x200"', 'Lembar', '6', '750.000', '4.500.000'],
      ['5.9', 'Daun Pintu "80x200"', 'Lembar', '2', '750.000', '1.500.000'],
      ['5.10', 'Jendela "250x150"', 'Lobang', '5', '550.000', '2.750.000'],
      ['5.11', 'Bingkai Jendela + Kaca', 'Lembar', '25', '350.000', '8.750.000'],
      ['5.12', 'Engsel Pintu', 'Set', '12', '30.000', '360.000'],
      ['5.13', 'Engsel Jendela', 'Set', '25', '20.000', '500.000'],
      ['5.14', 'Kunci Pintu', 'Pcs', '5', '15.000', '75.000'],
      ['5.15', 'Slot Pintu', 'Pcs', '8', '25.000', '200.000'],
      ['5.16', 'Slot Jendela', 'Pcs', '25', '10.000', '250.000'],
      ['5.17', 'Hak Angin', 'Pcs', '25', '10.000', '250.000'],
      ['5.18', 'Plistur Kayu', 'Kaleng', '19', '120.000', '2.280.000'],
      ['5.19', 'Handle Pintu', 'Set', '6', '150.000', '900.000'],
    ],
  },
  {
    title: 'VI. Toilet & Tempat Wudu (Terpisah)',
    subtotal: '12.830.000',
    rows: [
      ['6.1', 'Baja Ringan', 'Batang', '35', '95.000', '3.325.000'],
      ['6.2', 'Atap Spandek', 'm2', '25', '85.000', '2.125.000'],
      ['6.3', 'Kloset Jongkok', 'Unit', '2', '250.000', '500.000'],
      ['6.4', 'Pintu Toilet', 'Set', '2', '800.000', '1.600.000'],
      ['6.5', 'Keramik Lantai & Dinding', 'Dus', '66', '80.000', '5.280.000'],
    ],
  },
];

interface PemasukanRow {
  nama: string;
  nominalRaw: string;
  nominalNum: number;
  jenis: string;
  alamat: string;
  namaBarang: string;
  satuan: string;
  volume: string;
  hargaSatuan: string;
  tanggal: string;
  monthKey: string | null;
}

interface PengeluaranRow {
  namaBarang: string;
  satuan: string;
  volume: string;
  hargaSatuanRaw: string;
  hargaSatuanNum: number;
  jumlahHargaRaw: string;
  jumlahHargaNum: number;
  tanggal: string;
  monthKey: string | null;
}

interface KebutuhanItem {
  namaBarang: string;
  satuan: string;
  volume: string;
  jumlahHargaNum: number;
  donasiMasukNum: number;
  persenBulat: number;
  barWidth: number;
}

interface ProgresEntry {
  nama: string;
  nilai: string;
  state: 'done' | 'process' | 'pending';
  linkToKebutuhan: boolean;
}

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];
    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (char === '\r' && nextChar === '\n') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (char === '\n' || char === '\r') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows;
}

function parseNumber(val: string): number {
  if (!val) return 0;
  const cleaned = String(val).replace(/[^0-9.-]+/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function formatRupiahRingkas(num: number): string {
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  if (abs >= 1_000_000_000) {
    const val = (abs / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 });
    return `${sign}Rp ${val} M`;
  }
  if (abs >= 1_000_000) {
    const val = (abs / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 });
    return `${sign}Rp ${val} jt`;
  }
  if (abs >= 1_000) {
    const val = Math.round(abs / 1_000).toLocaleString('id-ID');
    return `${sign}Rp ${val} rb`;
  }
  return formatRupiah(num);
}

function normalizeKey(str: string): string {
  return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function extractMonthKey(dateStr: string): string | null {
  if (!dateStr) return null;
  const cleaned = String(dateStr).trim().split(' ')[0];
  const slashMatch = cleaned.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (slashMatch) {
    const month = parseInt(slashMatch[2], 10);
    const year = parseInt(slashMatch[3], 10);
    if (month >= 1 && month <= 12) return `${year}-${String(month).padStart(2, '0')}`;
  }
  const isoMatch = cleaned.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    if (month >= 1 && month <= 12) return `${year}-${String(month).padStart(2, '0')}`;
  }
  return null;
}

function formatMonthLabel(monthKey: string): string {
  const [year, m] = monthKey.split('-');
  return `${BULAN_NAMES[parseInt(m, 10) - 1] || m} ${year}`;
}

function capitalizeFirst(str: string): string {
  const s = String(str || '').trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

type DomasiTab = 'beranda' | 'progres' | 'donasi' | 'keuangan' | 'galeri';

export const DomasiView: React.FC = () => {
  const [tab, setTab] = useState<DomasiTab>('beranda');
  const [pemasukan, setPemasukan] = useState<PemasukanRow[]>([]);
  const [pengeluaran, setPengeluaran] = useState<PengeluaranRow[]>([]);
  const [kebutuhan, setKebutuhan] = useState<{ subtitle: string; items: KebutuhanItem[] }>({
    subtitle: 'Daftar material yang dibutuhkan untuk tahap pengerjaan saat ini:',
    items: [],
  });
  const [progres, setProgres] = useState<ProgresEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Beranda expanders
  const [showKebutuhan, setShowKebutuhan] = useState(false);
  const [showProfil, setShowProfil] = useState(false);
  const [showRab, setShowRab] = useState(false);

  // Donor search
  const [donorQuery, setDonorQuery] = useState('');
  const [donorPage, setDonorPage] = useState(1);

  // Keuangan tab
  const [keuMode, setKeuMode] = useState<'pemasukan' | 'pengeluaran'>('pemasukan');
  const [keuSearch, setKeuSearch] = useState('');
  const [keuJenis, setKeuJenis] = useState('');
  const [keuBulan, setKeuBulan] = useState('');
  const [keuPage, setKeuPage] = useState(1);

  // Copy bank account feedback
  const [copied, setCopied] = useState(false);

  // Live Firebase public config (optional QRIS override & optional Spreadsheet gallery link)
  const [donasiConfig, setDonasiConfig] = useState<DonasiPublicConfig>({});
  const [qrisZoomOpen, setQrisZoomOpen] = useState(false);

  const activeQrisSrc =
    donasiConfig.qrisUrl && isValidHttpsImageUrl(donasiConfig.qrisUrl)
      ? donasiConfig.qrisUrl
      : DEFAULT_QRIS_IMAGE;

  useEffect(() => {
    let active = true;
    const configPath = 'donasi_config/public';
    getDoc(doc(db, 'donasi_config', 'public'))
      .then((snap) => {
        if (!active || !snap.exists()) return;
        const d = snap.data();
        setDonasiConfig({
          ...(typeof d.qrisUrl === 'string' ? { qrisUrl: d.qrisUrl } : {}),
          ...(typeof d.gallerySheetCsvUrl === 'string'
            ? { gallerySheetCsvUrl: d.gallerySheetCsvUrl }
            : {}),
        });
      })
      .catch((err) => {
        try {
          handleFirestoreError(err, OperationType.GET, configPath);
        } catch {
          // Structured error logged; keep default bundled QRIS working
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!qrisZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrisZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrisZoomOpen]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        setError('');
        const [rIn, rOut, rKeb, rProg] = await Promise.all([
          fetch(PEMASUKAN_CSV_URL),
          fetch(PENGELUARAN_CSV_URL),
          fetch(KEBUTUHAN_CSV_URL),
          fetch(PROGRES_CSV_URL),
        ]);
        if (!rIn.ok || !rOut.ok || !rKeb.ok || !rProg.ok) {
          throw new Error('Gagal memuat data langsung dari Google Sheets.');
        }
        const [cIn, cOut, cKeb, cProg] = await Promise.all([
          rIn.text(),
          rOut.text(),
          rKeb.text(),
          rProg.text(),
        ]);
        if (!active) return;

        setPemasukan(
          parseCSV(cIn)
            .slice(1)
            .filter((cols) => cols.some((c) => c !== ''))
            .map((cols) => {
              const tanggal = cols[8] || '';
              return {
                nama: cols[0] || '',
                nominalRaw: cols[1] || '',
                nominalNum: parseNumber(cols[1]),
                jenis: cols[2] || '',
                alamat: cols[3] || '',
                namaBarang: cols[4] || '',
                satuan: cols[5] || '',
                volume: cols[6] || '',
                hargaSatuan: cols[7] || '',
                tanggal,
                monthKey: extractMonthKey(tanggal),
              };
            })
        );

        setPengeluaran(
          parseCSV(cOut)
            .slice(1)
            .filter((cols) => cols.some((c) => c !== ''))
            .map((cols) => {
              const tanggal = cols[5] || '';
              return {
                namaBarang: cols[0] || '',
                satuan: cols[1] || '',
                volume: cols[2] || '',
                hargaSatuanRaw: cols[3] || '',
                hargaSatuanNum: parseNumber(cols[3]),
                jumlahHargaRaw: cols[4] || '',
                jumlahHargaNum: parseNumber(cols[4]),
                tanggal,
                monthKey: extractMonthKey(tanggal),
              };
            })
        );

        // Parse Kebutuhan
        const rawKeb = parseCSV(cKeb);
        let hIdx = rawKeb.findIndex((cols) =>
          cols.some((c) => c.toLowerCase().replace(/\s+/g, '') === 'namabarang')
        );
        let sub = 'Daftar material yang dibutuhkan untuk tahap pengerjaan saat ini:';
        if (hIdx === -1) hIdx = 0;
        else if (hIdx > 0) {
          const titleCell = rawKeb[0].find((c) => c.trim() !== '');
          if (titleCell) sub = titleCell.trim();
        }
        const items: KebutuhanItem[] = rawKeb
          .slice(hIdx + 1)
          .filter((cols) => cols[0] && cols[0].trim() !== '')
          .map((cols) => {
            const jumlahHargaNum = parseNumber(cols[4]);
            const donasiMasukNum = parseNumber(cols[5]);
            const pctRaw = jumlahHargaNum > 0 ? (donasiMasukNum / jumlahHargaNum) * 100 : 0;
            return {
              namaBarang: cols[0] || '',
              satuan: cols[1] || '',
              volume: cols[2] || '',
              jumlahHargaNum,
              donasiMasukNum,
              persenBulat: Math.round(pctRaw),
              barWidth: Math.min(100, Math.max(0, pctRaw)),
            };
          });
        setKebutuhan({ subtitle: sub, items });

        // Parse Progres
        const rawProg = parseCSV(cProg).filter((cols) => cols.some((c) => c.trim() !== ''));
        const entries: ProgresEntry[] = [];
        const headerKeywords = [
          'progres pembangunan', 'pekerjaan', 'uraian', 'item',
          'kegiatan', 'nama', 'status', 'persentase', 'persen', 'progres',
        ];
        const detIdx = rawProg.findIndex((cols) => {
          const joined = cols.map((c) => c.toLowerCase()).join(' ');
          return /\b(pekerjaan|uraian|item|kegiatan|tahap|bagian|progres)\b/.test(joined) &&
            /\b(status|persentase|persen|capaian|keterangan)\b/.test(joined);
        });
        const startIdx = detIdx !== -1 ? detIdx + 1 : 0;
        const looksLikeStatus = (val: string) => {
          const low = val.toLowerCase();
          return (
            val.includes('%') ||
            /^\d+([.,]\d+)?\s*%?$/.test(val) ||
            low.includes('selesai') ||
            low.includes('proses') ||
            low.includes('belum') ||
            low.includes('rencana')
          );
        };
        for (let i = startIdx; i < rawProg.length; i++) {
          const cols = rawProg[i].map((c) => c.trim());
          const sIdx = cols.findIndex((c, idx) => idx > 0 && looksLikeStatus(c));
          let nama = '';
          let nilai = '';
          if (sIdx !== -1) {
            nilai = cols[sIdx];
            nama =
              [cols[1], cols[0], ...cols.slice(0, sIdx)].find(
                (v) => v && v !== nilai && !/^\d+$/.test(v)
              ) || '';
          } else {
            nama = cols[1] || cols[0] || '';
            nilai = cols[4] || '';
          }
          if (!nama || !nilai || headerKeywords.includes(nama.toLowerCase())) continue;
          let nf = nilai;
          if (/^0?\.\d+$/.test(nilai)) nf = `${Math.round(parseFloat(nilai) * 100)}%`;
          else if (/^\d+([.,]\d+)?$/.test(nilai)) nf = `${nilai.replace('.', ',')}%`;
          const lowV = nf.toLowerCase();
          let state: 'done' | 'process' | 'pending' = 'pending';
          if (nf.includes('%')) {
            const num = parseFloat(nf.replace(/[^0-9.,-]/g, '').replace(',', '.'));
            state = num >= 100 ? 'done' : num > 0 ? 'process' : 'pending';
          } else if (lowV.includes('selesai')) state = 'done';
          else if (lowV.includes('proses') || lowV.includes('berjalan')) state = 'process';
          const namaK = capitalizeFirst(nama);
          const nilaiK = capitalizeFirst(nf);
          entries.push({
            nama: namaK,
            nilai: nilaiK,
            state,
            linkToKebutuhan:
              namaK.toLowerCase().includes('dak atap') &&
              nilaiK.toLowerCase().includes('dalam proses'),
          });
        }
        setProgres(entries);
        setLoading(false);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat data Donasi');
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const summary = useMemo(() => {
    let sumUang = 0;
    let sumMatrial = 0;
    let sumLain = 0;
    for (const item of pemasukan) {
      const j = item.jenis.trim().toLowerCase();
      if (j.includes('uang') || j.includes('cash') || j.includes('tunai') || j.includes('transfer')) {
        sumUang += item.nominalNum;
      } else if (j.includes('matrial') || j.includes('material') || j.includes('barang')) {
        sumMatrial += item.nominalNum;
      } else {
        sumLain += item.nominalNum;
      }
    }
    const sumIn = sumUang + sumMatrial + sumLain;
    const sumOut = pengeluaran.reduce((a, b) => a + b.jumlahHargaNum, 0);
    const pctRaw = TARGET_RAB_PEMBANGUNAN > 0 ? (sumIn / TARGET_RAB_PEMBANGUNAN) * 100 : 0;
    return {
      sumUang,
      sumMatrial,
      sumIn,
      sumOut,
      saldo: sumIn - sumOut,
      pctLabel:
        pctRaw > 0 && pctRaw < 0.1
          ? `${pctRaw.toLocaleString('id-ID', { maximumFractionDigits: 2 })}%`
          : `${pctRaw.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`,
      pctBar: Math.min(100, Math.max(0, pctRaw)),
    };
  }, [pemasukan, pengeluaran]);

  const donorSearchResult = useMemo(() => {
    const key = normalizeKey(donorQuery);
    if (!key) return null;
    const matched = pemasukan.filter((i) => normalizeKey(i.nama).includes(key));
    const total = matched.reduce((a, b) => a + b.nominalNum, 0);
    const grouped = new Map<
      string,
      { nama: string; nominalNum: number; jenisSet: Set<string>; namaBarang: string; satuan: string; vol: number; hasVol: boolean }
    >();
    for (const item of matched) {
      const nb = item.nama.trim() || '-';
      const jb = item.jenis.trim() || '-';
      const bb = item.namaBarang.trim();
      const sb = item.satuan.trim();
      const v = parseNumber(item.volume);
      const gKey = bb
        ? `${normalizeKey(nb)}||b||${normalizeKey(bb)}||${normalizeKey(sb)}`
        : `${normalizeKey(nb)}||j||${normalizeKey(jb)}`;
      if (!grouped.has(gKey)) {
        grouped.set(gKey, {
          nama: nb,
          nominalNum: 0,
          jenisSet: new Set([jb]),
          namaBarang: bb || '-',
          satuan: sb,
          vol: 0,
          hasVol: false,
        });
      }
      const g = grouped.get(gKey)!;
      g.nominalNum += item.nominalNum;
      g.jenisSet.add(jb);
      if (v > 0) {
        g.vol += v;
        g.hasVol = true;
      }
    }
    const rows = Array.from(grouped.values()).map((g) => ({
      nama: g.nama,
      nominalNum: g.nominalNum,
      jenis: Array.from(g.jenisSet).filter((j) => j !== '-').join(', ') || '-',
      namaBarang: g.namaBarang,
      qtyText: g.hasVol
        ? `${g.vol.toLocaleString('id-ID', { maximumFractionDigits: 2 })} ${g.satuan}`.trim()
        : '',
    }));
    return { matchedCount: matched.length, total, rows };
  }, [donorQuery, pemasukan]);

  const jenisOptions = useMemo(() => {
    const s = new Set(pemasukan.map((p) => p.jenis).filter(Boolean));
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'id'));
  }, [pemasukan]);

  const bulanOptions = useMemo(() => {
    const s = new Set<string>();
    pemasukan.forEach((p) => p.monthKey && s.add(p.monthKey));
    pengeluaran.forEach((p) => p.monthKey && s.add(p.monthKey));
    return Array.from(s).sort((a, b) => b.localeCompare(a));
  }, [pemasukan, pengeluaran]);

  const totalKebutuhanRp = useMemo(
    () => kebutuhan.items.reduce((a, b) => a + b.jumlahHargaNum, 0),
    [kebutuhan]
  );
  const totalKebutuhanMasuk = useMemo(
    () => kebutuhan.items.reduce((a, b) => a + b.donasiMasukNum, 0),
    [kebutuhan]
  );
  const totalKebutuhanPct =
    totalKebutuhanRp > 0 ? Math.round((totalKebutuhanMasuk / totalKebutuhanRp) * 100) : 0;

  const filteredKeuRows = useMemo(() => {
    const q = keuSearch.trim().toLowerCase();
    if (keuMode === 'pemasukan') {
      return pemasukan.filter((i) => {
        const mj = !keuJenis || i.jenis === keuJenis;
        const mb = !keuBulan || i.monthKey === keuBulan;
        const hay = `${i.nama} ${i.jenis} ${i.alamat} ${i.namaBarang} ${i.tanggal}`.toLowerCase();
        return mj && mb && (!q || hay.includes(q));
      });
    }
    return pengeluaran.filter((i) => {
      const mb = !keuBulan || i.monthKey === keuBulan;
      const hay = `${i.namaBarang} ${i.satuan} ${i.tanggal}`.toLowerCase();
      return mb && (!q || hay.includes(q));
    });
  }, [keuMode, keuSearch, keuJenis, keuBulan, pemasukan, pengeluaran]);

  const handleCopyRek = () => {
    navigator.clipboard.writeText('1340031912743').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const totalKeuPages = Math.max(1, Math.ceil(filteredKeuRows.length / ROWS_PER_PAGE));
  const safeKeuPage = Math.min(keuPage, totalKeuPages);
  const keuSlice = filteredKeuRows.slice(
    (safeKeuPage - 1) * ROWS_PER_PAGE,
    safeKeuPage * ROWS_PER_PAGE
  );

  return (
    <div className="relative h-full overflow-y-auto animate-view-in">
      <div className="max-w-5xl mx-auto p-3 sm:p-4 space-y-3 pb-28">
        {/* Module Header (tab navigasi dipindahkan ke floating bottom nav bar) */}
        <header className="flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-emerald-950 dark:text-emerald-200 tracking-tight">
            Donasi Al-Barokah
          </h2>
        </header>

        {error && (
          <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {/* BERANDA RINGKAS (Muat satu layar tanpa banyak scroll) */}
        {tab === 'beranda' && (
          <div className="space-y-3">
            {/* Gabungan Kartu Sisa Saldo Kas + Capaian Donasi Pembangunan */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0f3f22] to-[#166534] text-white p-4 shadow-md space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-emerald-100/90">
                    Sisa Saldo Kas Pembangunan
                  </div>
                  <div
                    className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5 leading-tight"
                    title={formatRupiah(summary.saldo)}
                  >
                    {formatRupiahRingkas(summary.saldo)}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white/12 text-[10px] font-bold tracking-wide text-emerald-100">
                  {loading ? 'Memuat...' : 'LIVE'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-xl bg-black/20 px-3 py-2">
                <div className="min-w-0">
                  <div className="text-[10px] text-emerald-200/90">Uang</div>
                  <div
                    className="text-xs sm:text-sm font-bold tabular-nums mt-0.5 whitespace-nowrap"
                    title={formatRupiah(summary.sumUang)}
                  >
                    {formatRupiahRingkas(summary.sumUang)}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-emerald-200/90">Material</div>
                  <div
                    className="text-xs sm:text-sm font-bold tabular-nums mt-0.5 whitespace-nowrap"
                    title={formatRupiah(summary.sumMatrial)}
                  >
                    {formatRupiahRingkas(summary.sumMatrial)}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-emerald-200/90">Keluar</div>
                  <div
                    className="text-xs sm:text-sm font-bold tabular-nums mt-0.5 whitespace-nowrap"
                    title={formatRupiah(summary.sumOut)}
                  >
                    {formatRupiahRingkas(summary.sumOut)}
                  </div>
                </div>
              </div>

              {/* Capaian Donasi Pembangunan terintegrasi */}
              <div className="pt-2 border-t border-white/15 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-50">
                    Capaian Donasi Pembangunan
                  </span>
                  <span className="font-extrabold text-amber-300 tabular-nums">
                    {summary.pctLabel}
                  </span>
                </div>
                <div className="w-full h-2 bg-black/25 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-300 to-emerald-300 rounded-full transition-all duration-300"
                    style={{ width: `${summary.pctBar}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-emerald-100/90 tabular-nums">
                  <span title={formatRupiah(summary.sumIn)}>
                    Masuk: <strong className="text-white">{formatRupiahRingkas(summary.sumIn)}</strong>
                  </span>
                  <span title={formatRupiah(TARGET_RAB_PEMBANGUNAN)}>
                    Target: <strong className="text-white">{formatRupiahRingkas(TARGET_RAB_PEMBANGUNAN)}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Kebutuhan Material Terkini — satu baris tipis dengan bar progres mini */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowKebutuhan((v) => !v)}
                className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-emerald-950 dark:text-emerald-200 truncate">
                    Kebutuhan Material Terkini
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                    {formatRupiahRingkas(totalKebutuhanMasuk)} / {formatRupiahRingkas(totalKebutuhanRp)}
                  </div>
                </div>
                <div className="w-16 sm:w-24 shrink-0 space-y-0.5">
                  <div className="text-[10px] font-extrabold text-right text-emerald-800 dark:text-emerald-400 tabular-nums">
                    {totalKebutuhanPct}%
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-700 dark:bg-emerald-500 rounded-full"
                      style={{ width: `${Math.min(100, Math.max(0, totalKebutuhanPct))}%` }}
                    />
                  </div>
                </div>
                {showKebutuhan ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              {showKebutuhan && (
                <div className="px-3.5 pb-3 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <p className="text-[11px] text-emerald-900 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-lg px-2.5 py-1.5">
                    {kebutuhan.subtitle}
                  </p>
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                    <table className="w-full text-xs">
                      <thead className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200">
                        <tr>
                          <th className="text-left px-3 py-2">Nama Barang</th>
                          <th className="text-left px-3 py-2">Jumlah</th>
                          <th className="text-right px-3 py-2">Nilai</th>
                          <th className="text-left px-3 py-2 min-w-[120px]">Masuk</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {kebutuhan.items.map((it, i) => (
                          <tr key={i}>
                            <td className="px-3 py-2 font-semibold">{it.namaBarang}</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                              {it.volume} {it.satuan}
                            </td>
                            <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap">
                              {it.jumlahHargaNum > 0 ? formatRupiahRingkas(it.jumlahHargaNum) : '-'}
                            </td>
                            <td className="px-3 py-2">
                              <div className="flex justify-between text-[11px] tabular-nums mb-1">
                                <span className="font-bold text-emerald-800 dark:text-emerald-400">
                                  {it.persenBulat}%
                                </span>
                                <span className="text-slate-500">
                                  {it.donasiMasukNum > 0 ? formatRupiahRingkas(it.donasiMasukNum) : 'Belum'}
                                </span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-emerald-700 rounded-full"
                                  style={{ width: `${it.barWidth}%` }}
                                />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Dua tombol kecil sejajar 2 kolom: Profil & Legalitas + RAB */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowProfil((v) => !v);
                  setShowRab(false);
                }}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  showProfil
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white dark:bg-slate-900 text-emerald-950 dark:text-emerald-200 border-slate-200 dark:border-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="truncate">Profil &amp; Wakaf</span>
                {showProfil ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowRab((v) => !v);
                  setShowProfil(false);
                }}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  showRab
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white dark:bg-slate-900 text-emerald-950 dark:text-emerald-200 border-slate-200 dark:border-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="truncate">Rincian RAB</span>
                {showRab ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
              </button>
            </div>

            {showProfil && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p className="font-arabic text-center text-xl text-emerald-900 dark:text-emerald-300">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p>
                  Masjid Al-Barokah di Blok Kedungkacip, RT 13 RW 04, Desa Tanjungkerta, Kec. Kroya, Kab. Indramayu berdiri sejak <strong>tahun 1990</strong>. Melalui musyawarah warga <strong>25 Oktober 2025</strong> disepakati Pembangunan Ulang (Renovasi Total) menjadi bangunan 1 lantai seluas <strong>180 m²</strong> di atas tanah wakaf <strong>490 m²</strong> (NIB 10.24.000019337.0, SK BPN 29 Juli 2025).
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200 dark:border-slate-700">
                    <div className="text-slate-500">SK Kepala Desa</div>
                    <div className="font-bold mt-0.5">No. 188/1.048/Pem (Kuwu Rasmita)</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200 dark:border-slate-700">
                    <div className="text-slate-500">Target Waktu</div>
                    <div className="font-bold mt-0.5">24 Bulan (3 Tahap Utama)</div>
                  </div>
                </div>
                <p>
                  <strong>Panitia Inti:</strong> Penasehat Ust. Tarman · Ketua Masruchan · Sekretaris Ismail · Bendahara Dul Karim · Kontak: <strong>083821110706</strong>.
                </p>
              </div>
            )}

            {showRab && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
                {RAB_SECTIONS.map((sec) => (
                  <div key={sec.title} className="space-y-1.5">
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-lg px-3 py-1.5">
                      {sec.title}
                    </div>
                    <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                      <table className="w-full text-[11px] sm:text-xs min-w-[460px]">
                        <thead className="bg-slate-50 dark:bg-slate-800/70">
                          <tr>
                            <th className="text-left px-2.5 py-1.5">No</th>
                            <th className="text-left px-2.5 py-1.5">Nama Barang</th>
                            <th className="text-left px-2.5 py-1.5">Sat</th>
                            <th className="text-right px-2.5 py-1.5">Vol</th>
                            <th className="text-right px-2.5 py-1.5">Harga Sat.</th>
                            <th className="text-right px-2.5 py-1.5">Jumlah</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {sec.rows.map((r) => (
                            <tr key={r[0]}>
                              <td className="px-2.5 py-1.5 tabular-nums">{r[0]}</td>
                              <td className="px-2.5 py-1.5">{r[1]}</td>
                              <td className="px-2.5 py-1.5">{r[2]}</td>
                              <td className="px-2.5 py-1.5 text-right tabular-nums">{r[3]}</td>
                              <td className="px-2.5 py-1.5 text-right tabular-nums">{r[4]}</td>
                              <td className="px-2.5 py-1.5 text-right tabular-nums">{r[5]}</td>
                            </tr>
                          ))}
                          <tr className="bg-slate-50 dark:bg-slate-800/60 font-bold">
                            <td colSpan={5} className="px-2.5 py-1.5">
                              SUB TOTAL
                            </td>
                            <td className="px-2.5 py-1.5 text-right tabular-nums">
                              Rp {sec.subtotal}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
                <div className="rounded-xl overflow-hidden border border-emerald-200 dark:border-emerald-900">
                  <table className="w-full text-xs">
                    <tbody className="divide-y divide-emerald-100 dark:divide-emerald-900/60">
                      <tr>
                        <td className="px-3 py-2">Total Kebutuhan Material &amp; Alat (I – VI)</td>
                        <td className="px-3 py-2 text-right tabular-nums font-semibold">
                          Rp 498.985.000
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Estimasi Upah Tenaga Kerja (Borongan)</td>
                        <td className="px-3 py-2 text-right tabular-nums font-semibold">
                          Rp 135.000.000
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Biaya Tak Terduga / Operasional (5%)</td>
                        <td className="px-3 py-2 text-right tabular-nums font-semibold">
                          Rp 31.699.000
                        </td>
                      </tr>
                      <tr className="bg-emerald-800 text-white font-extrabold">
                        <td className="px-3 py-2.5">GRAND TOTAL</td>
                        <td className="px-3 py-2.5 text-right tabular-nums">
                          Rp 665.684.000
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PROGRES */}
        {tab === 'progres' && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-200">
              Progres 9 Tahapan Pembangunan
            </h3>
            {loading ? (
              <div className="text-xs text-slate-500 py-8 text-center">Memuat data progres...</div>
            ) : progres.length === 0 ? (
              <div className="text-xs text-slate-500 py-8 text-center">Belum ada data progres.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {progres.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (item.linkToKebutuhan) {
                        setTab('beranda');
                        setShowKebutuhan(true);
                      }
                    }}
                    className={`rounded-xl p-3.5 border text-left transition-colors ${
                      item.linkToKebutuhan ? 'cursor-pointer hover:ring-2 hover:ring-emerald-600' : 'cursor-default'
                    } ${
                      item.state === 'done'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                        : item.state === 'process'
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-medium opacity-85">{item.nama}</div>
                    <div className="text-sm sm:text-base font-extrabold mt-1">{item.nilai}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* DONASI */}
        {tab === 'donasi' && (
          <div className="space-y-4">
            {/* Search Donatur (dipindahkan ke tab Donasi) */}
            <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="search"
                value={donorQuery}
                onChange={(e) => {
                  setDonorQuery(e.target.value);
                  setDonorPage(1);
                }}
                placeholder="Cari nama donatur..."
                className="flex-1 bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none min-w-0"
              />
              {donorQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setDonorQuery('');
                    setDonorPage(1);
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-2 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            {donorSearchResult && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 p-3">
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Total Didonasikan
                  </div>
                  <div className="text-lg font-extrabold text-emerald-900 dark:text-emerald-300 tabular-nums">
                    {formatRupiah(donorSearchResult.total)}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    &ldquo;{donorQuery}&rdquo; · {donorSearchResult.matchedCount} catatan digabung menjadi{' '}
                    {donorSearchResult.rows.length} ringkasan
                  </div>
                </div>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-xs">
                    <thead className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200">
                      <tr>
                        <th className="text-left px-3 py-2">No</th>
                        <th className="text-left px-3 py-2">Nama</th>
                        <th className="text-right px-3 py-2">Nominal</th>
                        <th className="text-left px-3 py-2">Jenis</th>
                        <th className="text-left px-3 py-2">Barang</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {donorSearchResult.rows.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-4 text-slate-500">
                            Nama donatur tidak ditemukan.
                          </td>
                        </tr>
                      ) : (
                        donorSearchResult.rows
                          .slice((donorPage - 1) * ROWS_PER_PAGE, donorPage * ROWS_PER_PAGE)
                          .map((r, i) => (
                            <tr key={i}>
                              <td className="px-3 py-2 tabular-nums">
                                {(donorPage - 1) * ROWS_PER_PAGE + i + 1}
                              </td>
                              <td className="px-3 py-2 font-semibold">{r.nama}</td>
                              <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap">
                                {formatRupiah(r.nominalNum)}
                              </td>
                              <td className="px-3 py-2">{r.jenis}</td>
                              <td className="px-3 py-2">
                                {r.namaBarang}
                                {r.qtyText && (
                                  <span className="block text-[10px] text-slate-500">{r.qtyText}</span>
                                )}
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#064e3b] to-[#14532d] text-white p-6 space-y-4 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-emerald-200">
                    <HeartHandshake className="w-4 h-4" />
                    <span>Transfer Bank Resmi</span>
                  </div>
                  <div className="text-lg font-bold mt-2">BANK MANDIRI</div>
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-wide tabular-nums my-2">
                    1340031912743
                  </div>
                  <div className="text-sm text-emerald-100">
                    a.n. <strong>DULKARIM (Bendahara)</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyRek}
                  className="w-full py-2.5 px-4 rounded-xl bg-white text-emerald-950 text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-emerald-50 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Nomor Rekening Tersalin!' : 'Salin Nomor Rekening'}</span>
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 text-center space-y-3">
                <div>
                  <div className="text-sm font-bold text-emerald-950 dark:text-emerald-200">
                    Scan QRIS Instan
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    MASJID AL BAROKAH · NMID: ID1025453093722
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setQrisZoomOpen(true)}
                  aria-label="Perbesar gambar QRIS Masjid Al Barokah"
                  className="group relative mx-auto block w-full max-w-[240px] rounded-xl border border-slate-200 bg-white p-2 shadow-xs hover:shadow-md transition-shadow cursor-pointer"
                >
                  <img
                    src={activeQrisSrc}
                    alt="QRIS Resmi Masjid Al Barokah NMID ID1025453093722"
                    className="w-full h-auto rounded-lg object-contain"
                  />
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                    <Maximize2 className="w-3 h-3" />
                    <span>Ketuk untuk perbesar</span>
                  </span>
                </button>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQrisZoomOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Perbesar</span>
                  </button>
                  <a
                    href={activeQrisSrc}
                    download="QRIS-Masjid-Al-Barokah.jpeg"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh QRIS</span>
                  </a>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Konfirmasi / Info Pembangunan: <strong>083821110706</strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* KEUANGAN */}
        {tab === 'keuangan' && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                <div className="text-[11px] text-slate-500">Donasi Uang</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-900 dark:text-emerald-300 tabular-nums mt-0.5">
                  {formatRupiah(summary.sumUang)}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3">
                <div className="text-[11px] text-slate-500">Donasi Material</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-900 dark:text-emerald-300 tabular-nums mt-0.5">
                  {formatRupiah(summary.sumMatrial)}
                </div>
              </div>
              <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3">
                <div className="text-[11px] text-red-700 dark:text-red-300">Pengeluaran</div>
                <div className="text-xs sm:text-sm font-bold text-red-800 dark:text-red-300 tabular-nums mt-0.5">
                  {formatRupiah(summary.sumOut)}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 p-3">
                <div className="text-[11px] text-emerald-800 dark:text-emerald-300">Sisa Saldo</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-900 dark:text-emerald-200 tabular-nums mt-0.5">
                  {formatRupiah(summary.saldo)}
                </div>
              </div>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setKeuMode('pemasukan');
                  setKeuPage(1);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  keuMode === 'pemasukan'
                    ? 'bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Pemasukan ({pemasukan.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setKeuMode('pengeluaran');
                  setKeuJenis('');
                  setKeuPage(1);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  keuMode === 'pengeluaran'
                    ? 'bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Pengeluaran ({pengeluaran.length})
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-2">
              <input
                type="search"
                value={keuSearch}
                onChange={(e) => {
                  setKeuSearch(e.target.value);
                  setKeuPage(1);
                }}
                placeholder="Cari nama donatur, alamat, barang..."
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              {keuMode === 'pemasukan' && (
                <select
                  value={keuJenis}
                  onChange={(e) => {
                    setKeuJenis(e.target.value);
                    setKeuPage(1);
                  }}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Semua Jenis</option>
                  {jenisOptions.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              )}
              <select
                value={keuBulan}
                onChange={(e) => {
                  setKeuBulan(e.target.value);
                  setKeuPage(1);
                }}
                className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="">Semua Bulan</option>
                {bulanOptions.map((b) => (
                  <option key={b} value={b}>
                    {formatMonthLabel(b)}
                  </option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
              <table className="w-full text-xs min-w-[540px]">
                <thead className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200">
                  {keuMode === 'pemasukan' ? (
                    <tr>
                      <th className="text-left px-3 py-2">No</th>
                      <th className="text-left px-3 py-2">Nama</th>
                      <th className="text-right px-3 py-2">Nominal</th>
                      <th className="text-left px-3 py-2">Jenis</th>
                      <th className="text-left px-3 py-2">Barang</th>
                      <th className="text-left px-3 py-2">Tanggal</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="text-left px-3 py-2">No</th>
                      <th className="text-left px-3 py-2">Nama Barang</th>
                      <th className="text-left px-3 py-2">Vol</th>
                      <th className="text-right px-3 py-2">Harga Sat.</th>
                      <th className="text-right px-3 py-2">Jumlah</th>
                      <th className="text-left px-3 py-2">Tanggal</th>
                    </tr>
                  )}
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {keuSlice.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-500">
                        {loading ? 'Memuat data keuangan...' : 'Tidak ada data yang cocok.'}
                      </td>
                    </tr>
                  ) : keuMode === 'pemasukan' ? (
                    (keuSlice as PemasukanRow[]).map((item, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 tabular-nums">
                          {(safeKeuPage - 1) * ROWS_PER_PAGE + i + 1}
                        </td>
                        <td className="px-3 py-2 font-medium">{item.nama}</td>
                        <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap">
                          {item.nominalNum > 0 ? formatRupiah(item.nominalNum) : item.nominalRaw}
                        </td>
                        <td className="px-3 py-2">{item.jenis}</td>
                        <td className="px-3 py-2">{item.namaBarang}</td>
                        <td className="px-3 py-2 whitespace-nowrap">{item.tanggal}</td>
                      </tr>
                    ))
                  ) : (
                    (keuSlice as PengeluaranRow[]).map((item, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 tabular-nums">
                          {(safeKeuPage - 1) * ROWS_PER_PAGE + i + 1}
                        </td>
                        <td className="px-3 py-2 font-medium">{item.namaBarang}</td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          {item.volume} {item.satuan}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap">
                          {item.hargaSatuanNum > 0
                            ? formatRupiah(item.hargaSatuanNum)
                            : item.hargaSatuanRaw}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums whitespace-nowrap font-semibold">
                          {item.jumlahHargaNum > 0
                            ? formatRupiah(item.jumlahHargaNum)
                            : item.jumlahHargaRaw}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">{item.tanggal}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={safeKeuPage <= 1}
                onClick={() => setKeuPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-800 dark:border-emerald-500 text-xs font-semibold text-emerald-900 dark:text-emerald-300 disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Sebelumnya</span>
              </button>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                Hal {safeKeuPage} / {totalKeuPages}
              </span>
              <button
                type="button"
                disabled={safeKeuPage >= totalKeuPages}
                onClick={() => setKeuPage((p) => Math.min(totalKeuPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-800 dark:border-emerald-500 text-xs font-semibold text-emerald-900 dark:text-emerald-300 disabled:opacity-35 cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* GALERI (Tersinkronisasi real-time lewat Firebase & opsional Google Spreadsheet) */}
        {tab === 'galeri' && (
          <DonasiGallerySection
            config={donasiConfig}
            onConfigUpdated={setDonasiConfig}
          />
        )}
      </div>

      {/* QRIS Full-Resolution Lightbox Modal */}
      {qrisZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="QRIS Resmi Masjid Al Barokah"
          onClick={() => setQrisZoomOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-white rounded-2xl p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-emerald-950">
                QRIS MASJID AL BAROKAH · NMID: ID1025453093722
              </div>
              <button
                type="button"
                onClick={() => setQrisZoomOpen(false)}
                aria-label="Tutup tampilan QRIS"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeQrisSrc}
              alt="QRIS Resmi Masjid Al Barokah NMID ID1025453093722"
              className="w-full max-h-[72dvh] object-contain rounded-xl border border-slate-200 bg-white"
            />
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-500">
                Scan lewat Mobile Banking / e-Wallet berlogo QRIS
              </span>
              <a
                href={activeQrisSrc}
                download="QRIS-Masjid-Al-Barokah.jpeg"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Donasi Al-Barokah"
        className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-lg z-40 pb-safe"
      >
        <div className="relative grid grid-cols-5 items-end gap-0.5 px-1.5 py-1.5 rounded-2xl bg-white/94 dark:bg-slate-900/94 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
          {/* Beranda Donasi */}
          <button
            type="button"
            onClick={() => setTab('beranda')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors cursor-pointer ${
              tab === 'beranda'
                ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-300'
            }`}
          >
            <Home className="w-[18px] h-[18px] shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-bold leading-tight text-center">
              Beranda Donasi
            </span>
          </button>

          {/* Progres */}
          <button
            type="button"
            onClick={() => setTab('progres')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors cursor-pointer ${
              tab === 'progres'
                ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-300'
            }`}
          >
            <BarChart3 className="w-[18px] h-[18px] shrink-0" />
            <span className="text-[9.5px] sm:text-[10px] font-bold leading-tight text-center">
              Progres
            </span>
          </button>

          {/* Donasi (Menonjol & Berdenyut Lembut di Tengah) */}
          <button
            type="button"
            onClick={() => setTab('donasi')}
            className="flex flex-col items-center justify-end gap-0.5 pb-0.5 cursor-pointer group focus:outline-none"
            aria-label="Donasi"
          >
            <div
              className={`-mt-6 w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center ring-4 ring-white/95 dark:ring-slate-900 bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 text-amber-200 animate-donasi-pulse transition-transform group-active:scale-95 ${
                tab === 'donasi' ? 'from-amber-500 via-amber-400 to-emerald-700 text-emerald-950' : ''
              }`}
            >
              <HandHeart className="w-6 h-6 shrink-0" />
            </div>
            <span
              className={`text-[9.5px] sm:text-[10px] font-extrabold leading-tight ${
                tab === 'donasi'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-800 dark:text-emerald-300'
              }`}
            >
              Donasi
            </span>
          </button>

          {/* Keuangan */}
          <button
            type="button"
            onClick={() => setTab('keuangan')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors cursor-pointer ${
              tab === 'keuangan'
                ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-300'
            }`}
          >
            <Wallet className="w-[18px] h-[18px] shrink-0" />
            <span className="text-[9.5px] sm:text-[10px] font-bold leading-tight text-center">
              Keuangan
            </span>
          </button>

          {/* Galeri */}
          <button
            type="button"
            onClick={() => setTab('galeri')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors cursor-pointer ${
              tab === 'galeri'
                ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                : 'text-slate-500 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-300'
            }`}
          >
            <Images className="w-[18px] h-[18px] shrink-0" />
            <span className="text-[9.5px] sm:text-[10px] font-bold leading-tight text-center">
              Galeri
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};
