import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  FileSpreadsheet,
  Image as ImageIcon,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { getDownloadURL, ref as storageRef, uploadBytes } from 'firebase/storage';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  storage,
} from '../firebase';
import {
  GALLERY_LIMITS,
  GalleryPhotoItem,
  isValidGoogleSheetCsvUrl,
  isValidHttpsImageUrl,
  normalizeGoogleSheetCsvUrl,
  normalizeImageUrl,
  parseGallerySheetCsv,
  validateAndSanitizeGalleryDraft,
} from '../utils/galleryMedia';
import { BUNDLED_GALLERY_PHOTOS } from '../data/bundledGallery';

export interface DonasiPublicConfig {
  qrisUrl?: string;
  gallerySheetCsvUrl?: string;
}

interface DonasiGallerySectionProps {
  config: DonasiPublicConfig;
  onConfigUpdated: (next: DonasiPublicConfig) => void;
}

const CATEGORY_PRESETS = [
  'Konstruksi',
  'Pondasi',
  'Tempat Wudhu',
  'Material',
  'Gotong Royong',
  'Bongkaran',
  'Interior',
  'Finishing',
];

function formatTodayIndo(): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return '';
  }
}

export const DonasiGallerySection: React.FC<DonasiGallerySectionProps> = ({
  config,
  onConfigUpdated,
}) => {
  const [firebasePhotos, setFirebasePhotos] = useState<GalleryPhotoItem[]>([]);
  const [sheetPhotos, setSheetPhotos] = useState<GalleryPhotoItem[]>([]);
  const [loadingFirebase, setLoadingFirebase] = useState(true);
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [sheetError, setSheetError] = useState('');
  const [galleryError, setGalleryError] = useState('');

  // Lightbox & category filter state
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  // Admin panel & auth state
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<'firebase' | 'spreadsheet'>('firebase');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isDelegatedAdmin, setIsDelegatedAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authMsg, setAuthMsg] = useState('');

  // Add-photo form state
  const [title, setTitle] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('Konstruksi');
  const [dateLabel, setDateLabel] = useState(() => formatTodayIndo());
  const [submittingPhoto, setSubmittingPhoto] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Spreadsheet & QRIS config form state
  const [sheetUrlInput, setSheetUrlInput] = useState(config.gallerySheetCsvUrl || '');
  const [qrisUrlInput, setQrisUrlInput] = useState(config.qrisUrl || '');
  const [savingConfig, setSavingConfig] = useState(false);
  const [configFeedback, setConfigFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  useEffect(() => {
    setSheetUrlInput(config.gallerySheetCsvUrl || '');
    setQrisUrlInput(config.qrisUrl || '');
  }, [config.gallerySheetCsvUrl, config.qrisUrl]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setIsDelegatedAdmin(false);
      if (nextUser && nextUser.emailVerified && nextUser.email !== BOOTSTRAP_ADMIN_EMAIL) {
        try {
          const snap = await getDoc(doc(db, 'admins', nextUser.uid));
          setIsDelegatedAdmin(snap.exists() && snap.data()?.role === 'admin');
        } catch {
          setIsDelegatedAdmin(false);
        }
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      (user.email === BOOTSTRAP_ADMIN_EMAIL || isDelegatedAdmin),
  );

  // Live Firestore public gallery subscription (bounded & single-field filter — no composite index needed)
  useEffect(() => {
    setLoadingFirebase(true);
    setGalleryError('');
    const path = 'gallery_photos';
    const q = query(
      collection(db, path),
      where('visibility', '==', 'public'),
      limit(50),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items: GalleryPhotoItem[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const url = typeof d.imageUrl === 'string' ? normalizeImageUrl(d.imageUrl) : '';
          if (!isValidHttpsImageUrl(url)) return;
          const ts = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : 0;
          items.push({
            id: docSnap.id,
            title: typeof d.title === 'string' ? d.title : 'Dokumentasi',
            caption: typeof d.caption === 'string' ? d.caption : undefined,
            category: typeof d.category === 'string' ? d.category : undefined,
            dateLabel: typeof d.dateLabel === 'string' ? d.dateLabel : undefined,
            imageUrl: url,
            source: 'firebase',
            createdAtMs: ts,
          });
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setFirebasePhotos(items);
        setLoadingFirebase(false);
      },
      (err) => {
        setLoadingFirebase(false);
        setGalleryError('Gagal memuat galeri dari Firebase. Periksa koneksi internet Anda.');
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch {
          // Structured error logged via handleFirestoreError; keep UI interactive
        }
      },
    );
    return unsub;
  }, []);

  // Optional Google Sheets CSV gallery loader
  useEffect(() => {
    const csvUrl = config.gallerySheetCsvUrl?.trim();
    if (!csvUrl || !isValidGoogleSheetCsvUrl(csvUrl)) {
      setSheetPhotos([]);
      setSheetError('');
      return;
    }

    let cancelled = false;
    setLoadingSheet(true);
    setSheetError('');
    fetch(csvUrl, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        setSheetPhotos(parseGallerySheetCsv(text));
      })
      .catch(() => {
        if (!cancelled) {
          setSheetError('Sebagian foto dari Google Sheets belum dapat dimuat.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingSheet(false);
      });

    return () => {
      cancelled = true;
    };
  }, [config.gallerySheetCsvUrl]);

  const allPhotos = useMemo(() => {
    const seen = new Set<string>();
    const combined: GalleryPhotoItem[] = [];
    for (const item of [...firebasePhotos, ...sheetPhotos, ...BUNDLED_GALLERY_PHOTOS]) {
      if (seen.has(item.imageUrl)) continue;
      seen.add(item.imageUrl);
      combined.push(item);
    }
    return combined;
  }, [firebasePhotos, sheetPhotos]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const photo of allPhotos) {
      const cat = photo.category?.trim();
      if (!cat) continue;
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [allPhotos]);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'Semua') return allPhotos;
    return allPhotos.filter((p) => p.category === selectedCategory);
  }, [allPhotos, selectedCategory]);

  const normalizedPreviewUrl = useMemo(
    () => normalizeImageUrl(imageUrlInput),
    [imageUrlInput],
  );

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % visiblePhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, visiblePhotos.length]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setAuthMsg('Login dibatalkan.');
      } else if (msg.includes('unauthorized-domain')) {
        setAuthMsg(
          'Domain belum terdaftar di Firebase Console → Authentication → Settings → Authorized domains.',
        );
      } else {
        setAuthMsg('Gagal masuk dengan Google. Coba lagi atau pastikan popup diizinkan.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
      setAuthMsg('');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDirectStorageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormFeedback({ type: 'err', text: 'Pilih file gambar (JPG, PNG, atau WEBP).' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFormFeedback({
        type: 'err',
        text: 'Ukuran foto terlalu besar (maks. 5 MB). Kompres foto terlebih dahulu atau pakai link Google Drive.',
      });
      return;
    }

    setUploadingFile(true);
    setFormFeedback(null);
    try {
      const safeExt = (file.name.split('.').pop() || 'jpg').replace(/[^a-zA-Z0-9]/g, '').slice(0, 6);
      const fileRef = storageRef(storage, `gallery/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${safeExt}`);
      await uploadBytes(fileRef, file, { contentType: file.type });
      const downloadUrl = await getDownloadURL(fileRef);
      setImageUrlInput(downloadUrl);
      if (!title.trim()) {
        const cleanedName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
        setTitle(cleanedName.slice(0, GALLERY_LIMITS.titleMax));
      }
      setFormFeedback({
        type: 'ok',
        text: 'Foto berhasil diunggah ke Firebase Storage. Klik "Simpan ke Galeri" untuk menerbitkan.',
      });
    } catch {
      setFormFeedback({
        type: 'err',
        text: 'Unggah langsung ke Firebase Storage belum aktif di proyek Anda. Cara gratis & langsung jalan: unggah foto ke Google Drive (bagikan publik "Siapa saja yang memiliki link"), lalu tempel link-nya di kolom Link Foto di bawah.',
      });
    } finally {
      setUploadingFile(false);
    }
  };

  const handlePublishPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setFormFeedback(null);

    const validated = validateAndSanitizeGalleryDraft({
      title,
      imageUrl: imageUrlInput,
      caption,
      category,
      dateLabel,
    });

    if (!validated.ok) {
      setFormFeedback({ type: 'err', text: validated.error });
      return;
    }

    setSubmittingPhoto(true);
    const path = 'gallery_photos';
    try {
      await addDoc(collection(db, path), {
        ...validated.data,
        visibility: 'public',
        createdAt: serverTimestamp(),
        createdBy: user.uid,
      });
      setTitle('');
      setImageUrlInput('');
      setCaption('');
      setDateLabel(formatTodayIndo());
      setFormFeedback({
        type: 'ok',
        text: 'Foto berhasil diterbitkan! Web App dan aplikasi APK otomatis menampilkan foto baru ini.',
      });
    } catch (err) {
      setFormFeedback({
        type: 'err',
        text: 'Gagal menyimpan foto ke Firebase. Pastikan Anda login dengan akun admin yang terverifikasi.',
      });
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch {
        // logged
      }
    } finally {
      setSubmittingPhoto(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    if (!user || !isAdmin) return;
    setDeletingId(photoId);
    const path = `gallery_photos/${photoId}`;
    try {
      await deleteDoc(doc(db, 'gallery_photos', photoId));
      setConfirmDeleteId(null);
    } catch (err) {
      setFormFeedback({ type: 'err', text: 'Gagal menghapus foto.' });
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch {
        // logged
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setConfigFeedback(null);

    const normalizedSheet = sheetUrlInput.trim()
      ? normalizeGoogleSheetCsvUrl(sheetUrlInput)
      : '';
    const normalizedQris = qrisUrlInput.trim() ? normalizeImageUrl(qrisUrlInput) : '';

    if (normalizedSheet && !isValidGoogleSheetCsvUrl(normalizedSheet)) {
      setConfigFeedback({
        type: 'err',
        text: 'Link Google Sheets tidak valid. Pastikan diawali https://docs.google.com/spreadsheets/...',
      });
      return;
    }
    if (normalizedQris && !isValidHttpsImageUrl(normalizedQris)) {
      setConfigFeedback({
        type: 'err',
        text: 'Link gambar QRIS pengganti harus berupa URL https:// yang valid (atau kosongkan untuk memakai QRIS bawaan).',
      });
      return;
    }

    setSavingConfig(true);
    const path = 'donasi_config/public';
    try {
      const payload: Record<string, unknown> = {
        visibility: 'public',
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      };
      if (normalizedSheet) payload.gallerySheetCsvUrl = normalizedSheet;
      if (normalizedQris) payload.qrisUrl = normalizedQris;

      await setDoc(doc(db, 'donasi_config', 'public'), payload);
      onConfigUpdated({
        ...(normalizedSheet ? { gallerySheetCsvUrl: normalizedSheet } : {}),
        ...(normalizedQris ? { qrisUrl: normalizedQris } : {}),
      });
      setSheetUrlInput(normalizedSheet);
      setQrisUrlInput(normalizedQris);
      setConfigFeedback({
        type: 'ok',
        text: 'Pengaturan tersimpan! Semua pengguna Web App dan APK langsung memakai pengaturan terbaru.',
      });
    } catch (err) {
      setConfigFeedback({
        type: 'err',
        text: 'Gagal menyimpan pengaturan ke Firebase.',
      });
      try {
        handleFirestoreError(err, OperationType.WRITE, path);
      } catch {
        // logged
      }
    } finally {
      setSavingConfig(false);
    }
  };

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        {/* Header + Admin trigger */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-200">
              Galeri Dokumentasi Pembangunan ({allPhotos.length} Foto)
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
              Foto terkompresi ringan &amp; tersinkronisasi otomatis ke Web App dan APK
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAdminOpen((v) => !v)}
            aria-expanded={adminOpen}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              adminOpen
                ? 'bg-emerald-800 text-white'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>{adminOpen ? 'Tutup Kelola Galeri' : 'Kelola Galeri (Admin)'}</span>
          </button>
        </div>

        {/* Admin Panel */}
        {adminOpen && (
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-4">
            {!authReady ? (
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
                <span>Memeriksa status akun pengurus...</span>
              </div>
            ) : !user ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    <p className="font-bold text-emerald-950 dark:text-emerald-200">
                      Masuk sebagai Pengurus / Admin Masjid
                    </p>
                    <p>
                      Masuk dengan akun Google pengurus (<strong>{BOOTSTRAP_ADMIN_EMAIL}</strong>)
                      untuk menambah atau menghapus foto dokumentasi, atau menghubungkan tab Galeri
                      dari Google Spreadsheet.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleGoogleSignIn}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {authBusy ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <LogIn className="w-4 h-4" />
                  )}
                  <span>Masuk Admin dengan Google</span>
                </button>
                {authMsg && (
                  <p className="text-xs text-amber-800 dark:text-amber-300">{authMsg}</p>
                )}
              </div>
            ) : !isAdmin ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-amber-900 dark:text-amber-200">
                  Akun <strong>{user.email}</strong> tidak terdaftar sebagai admin galeri. Silakan
                  masuk menggunakan akun pengurus (<strong>{BOOTSTRAP_ADMIN_EMAIL}</strong>).
                </div>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Ganti Akun</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Admin bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-200/80 dark:border-emerald-800/70">
                  <div className="flex items-center gap-2 text-xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    <span className="font-bold text-emerald-950 dark:text-emerald-200">
                      Admin Aktif: {user.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Keluar</span>
                  </button>
                </div>

                {/* Mode switcher: Firebase vs Google Spreadsheet */}
                <div className="flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setAdminTab('firebase')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      adminTab === 'firebase'
                        ? 'bg-emerald-800 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-emerald-800'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Foto (Firebase)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('spreadsheet')}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      adminTab === 'spreadsheet'
                        ? 'bg-emerald-800 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-emerald-800'
                    }`}
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Google Spreadsheet &amp; QRIS</span>
                  </button>
                </div>

                {/* Tab 1: Tambah Foto ke Firebase */}
                {adminTab === 'firebase' && (
                  <form onSubmit={handlePublishPhoto} className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          Judul Foto *
                        </span>
                        <input
                          type="text"
                          required
                          maxLength={GALLERY_LIMITS.titleMax}
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Contoh: Pemasangan Kubah Utama"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          Tanggal (Opsional)
                        </span>
                        <input
                          type="text"
                          maxLength={GALLERY_LIMITS.dateLabelMax}
                          value={dateLabel}
                          onChange={(e) => setDateLabel(e.target.value)}
                          placeholder="Contoh: 16 Des 2026"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </label>
                    </div>

                    {/* Link Foto / Google Drive + Optional Firebase Storage upload */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          Link Foto (Google Drive / URL HTTPS) *
                        </span>
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 cursor-pointer">
                          {uploadingFile ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <CloudUpload className="w-3.5 h-3.5" />
                          )}
                          <span>{uploadingFile ? 'Mengunggah...' : 'Unggah File Foto'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingFile}
                            onChange={handleDirectStorageUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="relative">
                        <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="url"
                          required
                          maxLength={GALLERY_LIMITS.urlMax}
                          value={imageUrlInput}
                          onChange={(e) => setImageUrlInput(e.target.value)}
                          placeholder="Tempel link Google Drive (publik) atau link foto https://..."
                          className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Tips gratis: Unggah foto ke Google Drive → klik Bagikan → ubah ke{' '}
                        <strong>Siapa saja yang memiliki link</strong> → Salin link lalu tempel di
                        sini (otomatis dikonversi jadi gambar).
                      </p>
                    </div>

                    {/* Live Preview */}
                    {isValidHttpsImageUrl(normalizedPreviewUrl) && (
                      <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <img
                          src={normalizedPreviewUrl}
                          alt="Pratinjau foto"
                          className="w-20 h-16 rounded-lg object-cover bg-slate-100 dark:bg-slate-800 shrink-0"
                        />
                        <div className="min-w-0 text-[11px] space-y-0.5">
                          <div className="font-bold text-emerald-800 dark:text-emerald-300">
                            Pratinjau Gambar Siap
                          </div>
                          <div className="text-slate-500 dark:text-slate-400 truncate">
                            {normalizedPreviewUrl}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Category & Caption */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          Kategori
                        </span>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        >
                          {CATEGORY_PRESETS.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          Keterangan Singkat (Opsional)
                        </span>
                        <input
                          type="text"
                          maxLength={GALLERY_LIMITS.captionMax}
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          placeholder="Contoh: Gotong royong warga Blok C"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                      </label>
                    </div>

                    {formFeedback && (
                      <div
                        className={`px-3 py-2 rounded-xl text-xs font-medium ${
                          formFeedback.type === 'ok'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-900'
                        }`}
                      >
                        {formFeedback.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submittingPhoto || uploadingFile}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                    >
                      {submittingPhoto ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                      <span>{submittingPhoto ? 'Menyimpan...' : 'Simpan ke Galeri'}</span>
                    </button>
                  </form>
                )}

                {/* Tab 2: Sinkron Google Spreadsheet & QRIS */}
                {adminTab === 'spreadsheet' && (
                  <form onSubmit={handleSaveConfig} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                        Link CSV Tab Galeri Google Spreadsheet (Opsional)
                      </label>
                      <input
                        type="url"
                        maxLength={GALLERY_LIMITS.urlMax}
                        value={sheetUrlInput}
                        onChange={(e) => setSheetUrlInput(e.target.value)}
                        placeholder="https://docs.google.com/spreadsheets/d/.../pub?gid=...&single=true&output=csv"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        Buat tab baru bernama <strong>Galeri</strong> di Google Spreadsheet Anda
                        dengan kolom: <code>Judul</code>, <code>Link Foto</code> (bisa link Google
                        Drive publik), <code>Keterangan</code>, <code>Tanggal</code>,{' '}
                        <code>Kategori</code>. Lalu pilih{' '}
                        <strong>File → Bagikan → Publikasikan ke web → format CSV</strong> dan
                        tempel link-nya di atas.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                        Link Gambar QRIS Pengganti (Opsional — kosongkan untuk QRIS resmi bawaan)
                      </label>
                      <input
                        type="url"
                        maxLength={GALLERY_LIMITS.urlMax}
                        value={qrisUrlInput}
                        onChange={(e) => setQrisUrlInput(e.target.value)}
                        placeholder="Kosongkan untuk memakai QRIS MASJID AL BAROKAH bawaan"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    {configFeedback && (
                      <div
                        className={`px-3 py-2 rounded-xl text-xs font-medium ${
                          configFeedback.type === 'ok'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-900'
                        }`}
                      >
                        {configFeedback.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={savingConfig}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                    >
                      {savingConfig ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <RefreshCw className="w-3.5 h-3.5" />
                      )}
                      <span>{savingConfig ? 'Menyimpan...' : 'Simpan Pengaturan Sinkron'}</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        )}

        {/* Status / Errors */}
        {galleryError && (
          <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
            {galleryError}
          </div>
        )}
        {sheetError && (
          <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
            {sheetError}
          </div>
        )}

        {/* Loading State */}
        {(loadingFirebase || loadingSheet) && allPhotos.length === 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-[4/3] rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loadingFirebase && !loadingSheet && allPhotos.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-6 sm:p-8 text-center space-y-2.5">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <ImageIcon className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Belum Ada Foto Dokumentasi
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Foto perkembangan pembangunan Masjid Al-Barokah akan tampil otomatis di sini segera
              setelah pengurus menambahkannya lewat tombol{' '}
              <strong>Kelola Galeri (Admin)</strong> atau Google Spreadsheet.
            </p>
          </div>
        )}

        {/* Category Filter Strip */}
        {categoryCounts.length > 1 && (
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
            role="tablist"
            aria-label="Filter kategori galeri"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'Semua'}
              onClick={() => {
                setSelectedCategory('Semua');
                setActiveIndex(null);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                selectedCategory === 'Semua'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60'
              }`}
            >
              Semua ({allPhotos.length})
            </button>
            {categoryCounts.map(([cat, count]) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-800 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60'
                }`}
              >
                {cat} ({count})
              </button>
            ))}
          </div>
        )}

        {/* Live Photo Grid */}
        {visiblePhotos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {visiblePhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Lihat foto ${photo.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 cursor-pointer text-left"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {photo.category && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-950/75 text-emerald-100 text-[10px] font-bold backdrop-blur-xs">
                      {photo.category}
                    </span>
                  )}
                </button>
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-2">
                      {photo.title}
                    </div>
                    {photo.caption && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                      {photo.dateLabel ||
                        (photo.source === 'spreadsheet'
                          ? 'Spreadsheet'
                          : photo.source === 'firebase'
                            ? 'Firebase'
                            : 'Dokumentasi')}
                    </span>
                    {adminOpen && isAdmin && photo.source === 'firebase' && (
                      confirmDeleteId === photo.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={deletingId === photo.id}
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-bold cursor-pointer"
                          >
                            {deletingId === photo.id ? '...' : 'Hapus'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-semibold cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(photo.id)}
                          aria-label={`Hapus foto ${photo.title}`}
                          className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail foto ${activePhoto.title}`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-slate-950 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/65 hover:bg-black/85 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[70dvh]">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70dvh] w-auto object-contain"
              />
              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visiblePhotos.length)}
                    aria-label="Foto berikutnya"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 text-white space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold">{activePhoto.title}</h4>
                <span className="text-[11px] text-emerald-300 shrink-0 tabular-nums">
                  {activeIndex + 1} / {visiblePhotos.length}
                  {activePhoto.dateLabel ? ` · ${activePhoto.dateLabel}` : ''}
                </span>
              </div>
              {activePhoto.caption && (
                <p className="text-xs text-slate-300 leading-relaxed">{activePhoto.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
