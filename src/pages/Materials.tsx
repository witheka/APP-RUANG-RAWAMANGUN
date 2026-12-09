import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  RotateCw,
  Search,
  Send,
  Share2,
} from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { CategoryFilter } from '../components/CategoryFilter';
import { EmptyState } from '../components/EmptyState';
import { HeroBanner } from '../components/HeroBanner';
import { MaterialCard } from '../components/MaterialCard';
import { Modal } from '../components/Modal';
import { SearchBar } from '../components/SearchBar';
import { useApp } from '../context/AppContext';
import { MaterialCategory, MaterialItem } from '../types';

const CATEGORIES: MaterialCategory[] = ['Semua', 'Catatan', 'Ringkasan', 'Flashcard'];

export const Materials: React.FC = () => {
  const {
    materials,
    savedMaterialIds,
    setActiveTab,
    toggleSaveMaterial,
    incrementDownloadMaterial,
    addDiscussionComment,
    addNewMaterial,
    showToast,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<MaterialCategory>('Semua');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  // Share / upload demo material modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCourse, setNewCourse] = useState('Pengantar Komunikasi');
  const [newCategory, setNewCategory] = useState<'Catatan' | 'Ringkasan' | 'Flashcard'>('Catatan');
  const [newDesc, setNewDesc] = useState('');

  const selectedMaterial: MaterialItem | null = useMemo(
    () => materials.find((m) => m.id === selectedMaterialId) || null,
    [materials, selectedMaterialId]
  );

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return materials.filter((item) => {
      const categoryMatch =
        activeCategory === 'Semua' ? true : item.category === activeCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.courseName.toLowerCase().includes(q) ||
        item.uploader.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [materials, activeCategory, searchQuery]);

  const handleOpenMaterial = (mat: MaterialItem) => {
    setSelectedMaterialId(mat.id);
    setFlashcardIndex(0);
    setFlashcardFlipped(false);
  };

  const handleDownload = (mat: MaterialItem) => {
    incrementDownloadMaterial(mat.id);
    // Generate clean local text preview download so download action works smoothly in browser
    const content = `${mat.title}\nMata Kuliah: ${mat.courseName}\nOleh: ${mat.uploader}\n\n${mat.description}\n\n${mat.previewText || ''}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mat.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleShare = async (mat: MaterialItem) => {
    const shareText = `${mat.title} (${mat.courseName}) oleh ${mat.uploader} — Ruang Rawamangun UNJ`;
    if (navigator.share) {
      try {
        await navigator.share({ title: mat.title, text: shareText, url: window.location.href });
        return;
      } catch {
        // User canceled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} — ${window.location.href}`);
      showToast('Tautan materi disalin ke clipboard!');
    } catch {
      showToast('Tautan materi siap dibagikan!');
    }
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMaterial || !commentText.trim()) return;
    addDiscussionComment(selectedMaterial.id, commentText);
    setCommentText('');
  };

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addNewMaterial({
      title: newTitle.trim(),
      courseName: newCourse,
      category: newCategory,
      description: newDesc.trim() || 'Catatan belajar mahasiswa UNJ kampus Rawamangun.',
      previewText: newDesc.trim() || 'Ringkasan konsep utama perkuliahan.',
    });
    setNewTitle('');
    setNewDesc('');
    setShowUploadModal(false);
  };

  return (
    <div className="pb-24">
      <AppHeader
        variant="subpage"
        title="Peer Study & Review Exchange"
        onBack={() => setActiveTab('beranda')}
        rightAction={
          <button
            type="button"
            onClick={() => setShowSearch((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#173F20] hover:bg-[#173F20]/8"
            aria-label="Cari materi"
            aria-expanded={showSearch}
          >
            <Search className="w-5 h-5" strokeWidth={2.1} />
          </button>
        }
      />

      <main className="px-4 pt-3 space-y-4">
        {showSearch && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Cari judul, mata kuliah, pengunggah, jenis..."
          />
        )}

        <HeroBanner
          variant="materi"
          title="Belajar Bareng, Lebih Mudah!"
          description="Akses catatan, materi, dan diskusi dari teman UNJ."
        />

        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CategoryFilter
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
          </div>
          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="min-h-[40px] px-3 rounded-full bg-[#F5E99A] hover:bg-[#EFE080] text-[#173F20] text-[12px] font-bold flex items-center gap-1 shrink-0 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Unggah
          </button>
        </div>

        <section aria-label="Daftar materi" className="space-y-3">
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                isSaved={savedMaterialIds.includes(material.id)}
                onClick={() => handleOpenMaterial(material)}
              />
            ))
          ) : (
            <EmptyState
              title="Materi tidak ditemukan"
              description="Coba ubah kata kunci pencarian atau pilih kategori Semua untuk melihat seluruh catatan mahasiswa UNJ."
              actionLabel="Reset Pencarian"
              onAction={() => {
                setSearchQuery('');
                setActiveCategory('Semua');
              }}
            />
          )}
        </section>
      </main>

      {/* Modal Detail Materi */}
      <Modal
        open={Boolean(selectedMaterial)}
        onClose={() => setSelectedMaterialId(null)}
        title={selectedMaterial?.category || 'Detail Materi'}
      >
        {selectedMaterial && (
          <div className="space-y-4">
            <div className="bg-[#FFFDF5] rounded-2xl p-4 border border-[#173F20]/10 space-y-2">
              <span className="text-[12px] font-semibold text-[#477A35]">
                {selectedMaterial.courseName}
              </span>
              <h3 className="text-[17px] font-bold text-[#173F20] leading-snug">
                {selectedMaterial.title}
              </h3>
              <p className="text-[12px] text-[#556653]">
                Diunggah oleh <span className="font-semibold">{selectedMaterial.uploader}</span> •{' '}
                {selectedMaterial.fileInfo}
              </p>
              <p className="text-[13px] text-[#263326] leading-relaxed pt-1">
                {selectedMaterial.description}
              </p>
              {!selectedMaterial.isDiscussion && (
                <p className="text-[12px] font-semibold text-[#477A35] tabular-nums pt-1">
                  {selectedMaterial.downloads} unduhan • {selectedMaterial.viewsLabel} tayangan
                </p>
              )}
            </div>

            {/* Interactive Flashcard Preview */}
            {selectedMaterial.flashcards && selectedMaterial.flashcards.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12px] font-bold text-[#173F20]">
                  <span>Latihan Flashcard Interaktif</span>
                  <span className="tabular-nums">
                    Kartu {flashcardIndex + 1} / {selectedMaterial.flashcards.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFlashcardFlipped((prev) => !prev)}
                  className="w-full min-h-[140px] rounded-2xl p-5 bg-[#A8B98A] border border-[#173F20]/20 text-center flex flex-col items-center justify-center gap-2 transition-colors"
                >
                  <span className="text-[11px] font-bold text-[#477A35]">
                    {flashcardFlipped ? 'JAWABAN' : 'PERTANYAAN'} (Ketuk untuk balik)
                  </span>
                  <p className="text-[14px] font-bold text-[#173F20] leading-relaxed">
                    {flashcardFlipped
                      ? selectedMaterial.flashcards[flashcardIndex].answer
                      : selectedMaterial.flashcards[flashcardIndex].question}
                  </p>
                  <RotateCw className="w-4 h-4 text-[#477A35] mt-1" />
                </button>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardFlipped(false);
                      setFlashcardIndex((i) =>
                        i === 0 ? selectedMaterial.flashcards!.length - 1 : i - 1
                      );
                    }}
                    className="flex-1 min-h-[40px] rounded-xl bg-[#FFFDF5] border border-[#173F20]/12 text-[12px] font-bold text-[#173F20] flex items-center justify-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardFlipped(false);
                      setFlashcardIndex((i) => (i + 1) % selectedMaterial.flashcards!.length);
                    }}
                    className="flex-1 min-h-[40px] rounded-xl bg-[#FFFDF5] border border-[#173F20]/12 text-[12px] font-bold text-[#173F20] flex items-center justify-center gap-1"
                  >
                    Berikutnya <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Preview text for Notes & Summaries */}
            {selectedMaterial.previewText && (
              <div className="bg-[#F5E99A]/45 rounded-2xl p-4 border border-[#173F20]/10">
                <p className="text-[11px] font-bold text-[#173F20] mb-1">Cuplikan Isi Materi</p>
                <p className="text-[13px] text-[#263326] leading-relaxed">
                  {selectedMaterial.previewText}
                </p>
              </div>
            )}

            {/* Discussion Thread */}
            {selectedMaterial.isDiscussion && (
              <div className="space-y-3">
                <h4 className="text-[13px] font-bold text-[#173F20]">
                  Diskusi Terbaru ({selectedMaterial.discussionReplyCount} jawaban)
                </h4>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {selectedMaterial.comments?.map((cmt) => (
                    <div
                      key={cmt.id}
                      className="bg-[#FFFDF5] rounded-2xl p-3 border border-[#173F20]/10"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#173F20]">{cmt.author}</span>
                        <span className="text-[#6D7D6B]">{cmt.timeAgo}</span>
                      </div>
                      <p className="text-[13px] text-[#263326] mt-1 leading-snug">{cmt.text}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Tulis tanggapan diskusi..."
                    className="flex-1 h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
                  />
                  <button
                    type="submit"
                    className="min-w-[44px] min-h-[44px] rounded-2xl bg-[#173F20] text-[#FFFDF5] flex items-center justify-center shrink-0"
                    aria-label="Kirim tanggapan"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* Action Buttons: Unduh, Simpan, Bagikan */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleDownload(selectedMaterial)}
                className="min-h-[44px] rounded-2xl bg-[#173F20] text-[#FFFDF5] text-[12px] font-bold flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Unduh
              </button>
              <button
                type="button"
                onClick={() => toggleSaveMaterial(selectedMaterial.id)}
                className={`min-h-[44px] rounded-2xl text-[12px] font-bold flex items-center justify-center gap-1.5 border transition-colors ${
                  savedMaterialIds.includes(selectedMaterial.id)
                    ? 'bg-[#F5E99A] text-[#173F20] border-[#173F20]/25'
                    : 'bg-[#FFFDF5] text-[#173F20] border-[#173F20]/15'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                {savedMaterialIds.includes(selectedMaterial.id) ? 'Tersimpan' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={() => handleShare(selectedMaterial)}
                className="min-h-[44px] rounded-2xl bg-[#FFFDF5] text-[#173F20] border border-[#173F20]/15 text-[12px] font-bold flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-4 h-4" />
                Bagikan
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Bagikan Materi Baru */}
      <Modal
        open={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Bagikan Materi Belajar"
      >
        <form onSubmit={handleCreateMaterial} className="space-y-3">
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">Judul Materi</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Contoh: Ringkasan Komunikasi Massa"
              className="w-full h-11 px-3.5 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">
                Mata Kuliah
              </label>
              <select
                value={newCourse}
                onChange={(e) => setNewCourse(e.target.value)}
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              >
                <option value="Pengantar Komunikasi">Pengantar Komunikasi</option>
                <option value="Teori Komunikasi">Teori Komunikasi</option>
                <option value="Penulisan Naskah PR">Penulisan Naskah PR</option>
                <option value="Analisis Media Digital">Analisis Media Digital</option>
                <option value="Etika & Hukum Media">Etika & Hukum Media</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#173F20] mb-1">Jenis</label>
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as 'Catatan' | 'Ringkasan' | 'Flashcard')
                }
                className="w-full h-11 px-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              >
                <option value="Catatan">Catatan</option>
                <option value="Ringkasan">Ringkasan</option>
                <option value="Flashcard">Flashcard</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-bold text-[#173F20] mb-1">
              Ringkasan / Deskripsi
            </label>
            <textarea
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Tuliskan poin utama materi agar mudah dipelajari teman sekelas..."
              className="w-full p-3 rounded-2xl bg-[#FFFDF5] border border-[#173F20]/15 text-[13px]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#173F20] text-[#FFFDF5] font-bold text-[14px]"
          >
            Bagikan ke Peer Study Exchange
          </button>
        </form>
      </Modal>
    </div>
  );
};
