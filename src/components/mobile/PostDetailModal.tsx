import { useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Heart,
  MessageCircle,
  MessageSquareWarning,
  Send,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import {
  BRAND_MAP,
  CHECKLIST_LABELS,
  STATUS_LIST,
  type PostChecklist,
  type PostStatus,
  type SocialPost,
} from '../../data/socialAppData';
import {
  buildPostShareSummary,
  buildWhatsAppShareUrl,
  countChecklistDone,
  formatFullDatePt,
} from '../../utils/socialAppLogic';
import { StatusBadge } from './StatusBadge';

interface PostDetailModalProps {
  post: SocialPost;
  todayIso: string;
  onClose: () => void;
  onToggleChecklist: (postId: string, key: keyof PostChecklist) => void;
  onApprove: (postId: string) => void;
  onRequestAdjustment: (postId: string, note: string) => void;
  onChangeStatus: (postId: string, status: PostStatus) => void;
  onDelete: (postId: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info') => void;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function PostDetailModal({
  post,
  todayIso,
  onClose,
  onToggleChecklist,
  onApprove,
  onRequestAdjustment,
  onChangeStatus,
  onDelete,
  onNotify,
}: PostDetailModalProps) {
  const brand = BRAND_MAP[post.brandId];
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [showAdjustForm, setShowAdjustForm] = useState(false);
  const [adjustText, setAdjustText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { done, total } = countChecklistDone(post.checklist);
  const shareSummary = buildPostShareSummary(post);
  const whatsappHref = buildWhatsAppShareUrl(shareSummary);

  const handleCopyCaption = async () => {
    const fullCaption = `${post.caption}\n\n${post.hashtags}`.trim();
    const ok = await copyTextSafe(fullCaption);
    setCopiedCaption(true);
    onNotify(ok ? 'Legenda e hashtags copiadas!' : 'Não foi possível copiar automaticamente.', ok ? 'success' : 'info');
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const handleCopySummary = async () => {
    const ok = await copyTextSafe(shareSummary);
    setCopiedSummary(true);
    onNotify(ok ? 'Resumo pronto copiado para compartilhar!' : 'Não foi possível copiar o resumo.', ok ? 'success' : 'info');
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleSubmitAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = adjustText.trim();
    if (!trimmed) return;
    onRequestAdjustment(post.id, trimmed);
    setAdjustText('');
    setShowAdjustForm(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes do post: ${post.title}`}
      className="animate-fade-in absolute inset-0 z-50 flex flex-col justify-end bg-[#1F1716]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up flex max-h-[93%] flex-col overflow-hidden rounded-t-[28px] bg-[#FBF8F5] shadow-2xl dark:bg-[#1D1716]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle & top bar */}
        <div className="shrink-0 border-b border-[#E7DAD2] bg-[#FBF8F5] px-4 pt-2 pb-3 dark:border-[#352C2A] dark:bg-[#221C1B]">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#D8C7BD] dark:bg-[#493D3A]" />
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <StatusBadge status={post.status} compact />
                <span className="truncate text-[11px] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
                  {formatFullDatePt(post.date, todayIso)} · {post.time}
                </span>
              </div>
              <h2 className="mt-1 truncate text-[15px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                {post.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do post"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFE5DE] text-[#5E4F4D] hover:bg-[#E4D5CB] dark:bg-[#312826] dark:text-[#E5D7D0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Content */}
        <div className="app-scroll flex-1 space-y-4 px-4 py-4">
          {/* Instagram Visual Mockup Card */}
          <article className="overflow-hidden rounded-2xl border border-[#E7DAD2] bg-white shadow-xs dark:border-[#3A302E] dark:bg-[#241E1D]">
            <div className="flex items-center justify-between px-3 py-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#E7DAD2] bg-[#FBF8F5] dark:border-[#493D3A] dark:bg-[#312826]">
                  {brand.logoUrl ? (
                    <img
                      src={brand.logoUrl}
                      alt={brand.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-bold text-[#C4604F]">
                      {brand.name.slice(0, 2)}
                    </span>
                  )}
                </div>
                <div className="leading-tight">
                  <div className="text-[12px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                    {brand.handle}
                  </div>
                  <div className="text-[10px] text-[#7C6A67] dark:text-[#A99B95]">
                    {post.network} · {post.format}
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-[#8C7974] uppercase dark:text-[#A99B95]">
                Preview
              </span>
            </div>

            <div className="relative flex w-full items-center justify-center overflow-hidden bg-[#F5ECE6] dark:bg-[#2B2321]">
              <img
                src={post.imageUrl}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="block max-h-[430px] w-full object-contain"
              />
            </div>

            {/* Mockup action icons */}
            <div className="flex items-center justify-between px-3 pt-2.5 text-[#3E312F] dark:text-[#E5D7D0]">
              <div className="flex items-center gap-3.5">
                <Heart className="h-[19px] w-[19px]" strokeWidth={1.8} />
                <MessageCircle className="h-[19px] w-[19px]" strokeWidth={1.8} />
                <Send className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </div>
              <Bookmark className="h-[19px] w-[19px]" strokeWidth={1.8} />
            </div>

            {/* Caption + Hashtags */}
            <div className="space-y-1.5 px-3 pt-2 pb-3 text-[12.5px] leading-relaxed text-[#3E312F] dark:text-[#EDE2DC]">
              <p className="whitespace-pre-line">
                <span className="font-bold">{brand.handle.replace('@', '')} </span>
                {post.caption}
              </p>
              {post.hashtags && (
                <p className="text-[12px] font-medium text-[#2F6296] dark:text-[#8FB8E8]">
                  {post.hashtags}
                </p>
              )}
            </div>
          </article>

          {/* 1-Click Copy Caption */}
          <button
            type="button"
            onClick={handleCopyCaption}
            className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl border text-[13px] font-bold transition active:scale-[0.98] ${
              copiedCaption
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : 'border-[#DFCFC6] bg-white text-[#3E312F] hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#26201F] dark:text-[#F6EEE9]'
            }`}
          >
            {copiedCaption ? (
              <>
                <Check className="h-4 w-4" />
                Legenda copiada!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copiar legenda
              </>
            )}
          </button>

          {/* Pre-post Interactive Checklist */}
          <section className="rounded-2xl border border-[#E7DAD2] bg-white p-3.5 dark:border-[#3A302E] dark:bg-[#221C1B]">
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                Checklist antes de postar
              </h3>
              <span className="text-[11px] font-bold text-[#B85445] tabular-nums dark:text-[#EE9481]">
                {done}/{total} concluídos
              </span>
            </div>
            <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE5DE] dark:bg-[#352C2A]">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${(done / total) * 100}%` }}
              />
            </div>
            <ul className="space-y-1.5">
              {CHECKLIST_LABELS.map((item) => {
                const checked = post.checklist[item.key];
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => onToggleChecklist(post.id, item.key)}
                      role="checkbox"
                      aria-checked={checked}
                      className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition hover:bg-[#F7F1ED] dark:hover:bg-[#2E2625]"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          checked
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-[#CBB8AE] bg-white dark:border-[#554743] dark:bg-[#1E1817]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          checked
                            ? 'text-[#7C6A67] line-through dark:text-[#968781]'
                            : 'text-[#3E312F] dark:text-[#F0E6E1]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Approval Flow */}
          <section className="space-y-2.5 rounded-2xl border border-[#E7DAD2] bg-white p-3.5 dark:border-[#3A302E] dark:bg-[#221C1B]">
            <h3 className="text-[13px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
              Aprovação do conteúdo
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onApprove(post.id)}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-[13px] font-bold text-white shadow-xs transition hover:bg-emerald-700 active:scale-[0.97]"
              >
                <CheckCircle2 className="h-4 w-4" />
                Aprovar
              </button>
              <button
                type="button"
                onClick={() => setShowAdjustForm((v) => !v)}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 px-3 text-[13px] font-bold text-amber-900 transition hover:bg-amber-100 active:scale-[0.97] dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
              >
                <MessageSquareWarning className="h-4 w-4" />
                Pedir ajuste
              </button>
            </div>

            {showAdjustForm && (
              <form onSubmit={handleSubmitAdjustment} className="space-y-2 pt-1">
                <label htmlFor="adjustment-input" className="sr-only">
                  Descreva o ajuste desejado
                </label>
                <textarea
                  id="adjustment-input"
                  rows={2}
                  value={adjustText}
                  onChange={(e) => setAdjustText(e.target.value)}
                  placeholder="Ex.: Trocar cor do título ou ajustar preço na arte..."
                  className="w-full rounded-xl border border-[#DFCFC6] bg-[#FBF8F5] p-2.5 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] focus:border-[#C4604F] dark:border-[#493D3A] dark:bg-[#191413] dark:text-[#F6EEE9]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdjustForm(false);
                      setAdjustText('');
                    }}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#7C6A67] dark:text-[#B9ABA4]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={!adjustText.trim()}
                    className="rounded-lg bg-[#C4604F] px-3.5 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                  >
                    Enviar ajuste
                  </button>
                </div>
              </form>
            )}

            {post.adjustmentNotes.length > 0 && (
              <div className="space-y-1.5 border-t border-[#F0E5DF] pt-2.5 dark:border-[#342B29]">
                <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  Ajustes solicitados ({post.adjustmentNotes.length})
                </p>
                {post.adjustmentNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl bg-amber-50 px-3 py-2 text-[12px] text-amber-950 dark:bg-amber-500/12 dark:text-amber-100"
                  >
                    <p>{note.text}</p>
                    <span className="mt-0.5 block text-[10px] opacity-70">{note.createdAt}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Quick status change */}
            <div className="flex items-center justify-between gap-2 border-t border-[#F0E5DF] pt-2.5 dark:border-[#342B29]">
              <label
                htmlFor="post-status-select"
                className="text-[11.5px] font-semibold text-[#6C5C58] dark:text-[#B9ABA4]"
              >
                Alterar status:
              </label>
              <select
                id="post-status-select"
                value={post.status}
                onChange={(e) => onChangeStatus(post.id, e.target.value as PostStatus)}
                className="h-9 rounded-xl border border-[#DFCFC6] bg-[#FBF8F5] px-2.5 text-[12px] font-semibold text-[#3E312F] dark:border-[#493D3A] dark:bg-[#1A1514] dark:text-[#F6EEE9]"
              >
                {STATUS_LIST.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Share & Delete */}
          <section className="space-y-2 pb-2">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12px] font-bold text-[#3E312F] transition hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#F6EEE9]"
              >
                {copiedSummary ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
                {copiedSummary ? 'Resumo copiado' : 'Copiar resumo'}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 px-3 text-[12px] font-bold text-[#146C38] transition hover:bg-[#25D366]/25 dark:bg-[#25D366]/20 dark:text-[#7BF0A5]"
              >
                <Send className="h-3.5 w-3.5" />
                Enviar WhatsApp
              </a>
            </div>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl text-[12px] font-medium text-[#8C7974] transition hover:bg-red-50 hover:text-red-700 dark:text-[#A99B95] dark:hover:bg-red-500/12 dark:hover:text-red-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Excluir post
              </button>
            ) : (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 dark:border-red-500/40 dark:bg-red-500/12">
                <span className="text-[12px] font-semibold text-red-800 dark:text-red-200">
                  Confirmar exclusão?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg px-2 py-1 text-xs font-semibold text-[#5E4F4D] dark:text-[#D9CBC4]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(post.id)}
                    className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
