import { useState } from 'react';
import { CalendarDays, Lightbulb, X } from 'lucide-react';
import {
  BRANDS,
  BRAND_IMAGE_LIBRARY,
  IDEA_CATEGORIES,
  POST_FORMATS,
  SOCIAL_NETWORKS,
  STATUS_LIST,
  type BrandId,
  type ClientBrandId,
  type ContentIdea,
  type IdeaCategory,
  type PostFormat,
  type PostStatus,
  type SocialNetwork,
  type SocialPost,
} from '../../data/socialAppData';

interface QuickAddModalProps {
  defaultBrand: BrandId;
  defaultDateIso: string;
  initialMode?: 'post' | 'idea';
  onClose: () => void;
  onAddPost: (post: SocialPost) => void;
  onAddIdea: (idea: ContentIdea) => void;
}

export function QuickAddModal({
  defaultBrand,
  defaultDateIso,
  initialMode = 'post',
  onClose,
  onAddPost,
  onAddIdea,
}: QuickAddModalProps) {
  const startBrand: ClientBrandId = defaultBrand === 'all' ? 'festa' : defaultBrand;

  const [mode, setMode] = useState<'post' | 'idea'>(initialMode);
  const [brandId, setBrandId] = useState<ClientBrandId>(startBrand);
  const [title, setTitle] = useState('');

  // Post fields
  const [date, setDate] = useState(defaultDateIso);
  const [time, setTime] = useState('18:00');
  const [network, setNetwork] = useState<SocialNetwork>('Instagram');
  const [format, setFormat] = useState<PostFormat>('Post único');
  const [status, setStatus] = useState<PostStatus>('producao');
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [imageUrl, setImageUrl] = useState(
    BRAND_IMAGE_LIBRARY[startBrand][0]?.url ?? '/assets/aistudio/1_a5ccb4b6.png'
  );

  // Idea fields
  const [category, setCategory] = useState<IdeaCategory>('Educativo');
  const [hook, setHook] = useState('');
  const [audioNote, setAudioNote] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');

  const handleChangeBrand = (next: ClientBrandId) => {
    setBrandId(next);
    const first = BRAND_IMAGE_LIBRARY[next][0]?.url;
    if (first) setImageUrl(first);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    if (mode === 'post') {
      const post: SocialPost = {
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        brandId,
        title: cleanTitle,
        date,
        time,
        network,
        format,
        status,
        caption: caption.trim() || `Conteúdo planejado para ${cleanTitle}.`,
        hashtags: hashtags.trim() || '#SocialMedia #ConteudoEstrategico',
        imageUrl,
        checklist: {
          artApproved: false,
          captionReviewed: false,
          bioLinkOk: false,
          timeChecked: false,
        },
        adjustmentNotes: [],
      };
      onAddPost(post);
      return;
    }

    const idea: ContentIdea = {
      id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      brandId,
      title: cleanTitle,
      category,
      hook: hook.trim() || `“${cleanTitle}”`,
      audioNote: audioNote.trim() || undefined,
      referenceUrl: referenceUrl.trim() || undefined,
      createdAt: defaultDateIso,
    };
    onAddIdea(idea);
  };

  const imageOptions = BRAND_IMAGE_LIBRARY[brandId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Adicionar novo post ou ideia"
      className="animate-fade-in absolute inset-0 z-50 flex flex-col justify-end bg-[#1F1716]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up flex max-h-[92%] flex-col overflow-hidden rounded-t-[28px] bg-[#FBF8F5] shadow-2xl dark:bg-[#1D1716]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 border-b border-[#E7DAD2] bg-[#FBF8F5] px-4 pt-2 pb-3 dark:border-[#352C2A] dark:bg-[#221C1B]">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#D8C7BD] dark:bg-[#493D3A]" />
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
              Criar rápido
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela de criação"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE5DE] text-[#5E4F4D] dark:bg-[#312826] dark:text-[#E5D7D0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode switch */}
          <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#EFE5DE] p-1 dark:bg-[#2D2524]">
            <button
              type="button"
              onClick={() => setMode('post')}
              className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl text-[12.5px] font-bold transition ${
                mode === 'post'
                  ? 'bg-white text-[#B85445] shadow-xs dark:bg-[#3D3230] dark:text-[#F4A696]'
                  : 'text-[#6C5C58] dark:text-[#B9ABA4]'
              }`}
            >
              <CalendarDays className="h-4 w-4" />
              Novo post
            </button>
            <button
              type="button"
              onClick={() => setMode('idea')}
              className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl text-[12.5px] font-bold transition ${
                mode === 'idea'
                  ? 'bg-white text-[#B85445] shadow-xs dark:bg-[#3D3230] dark:text-[#F4A696]'
                  : 'text-[#6C5C58] dark:text-[#B9ABA4]'
              }`}
            >
              <Lightbulb className="h-4 w-4" />
              Nova ideia
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="app-scroll flex-1 space-y-3.5 px-4 py-4">
          {/* Shared brand & title */}
          <div className="space-y-1">
            <label htmlFor="qa-brand" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
              Marca / Cliente
            </label>
            <select
              id="qa-brand"
              value={brandId}
              onChange={(e) => handleChangeBrand(e.target.value as ClientBrandId)}
              className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[13px] font-semibold text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
            >
              {BRANDS.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="qa-title" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
              {mode === 'post' ? 'Título do post' : 'Título da ideia'}
            </label>
            <input
              id="qa-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                mode === 'post'
                  ? 'Ex.: Reels montando a Cesta Café Doce'
                  : 'Ex.: Gancho sobre prazo de encomendas'
              }
              className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[13px] text-[#3E312F] placeholder:text-[#9D8B85] focus:border-[#C4604F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
            />
          </div>

          {mode === 'post' ? (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label htmlFor="qa-date" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                    Data
                  </label>
                  <input
                    id="qa-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="qa-time" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                    Horário
                  </label>
                  <input
                    id="qa-time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label htmlFor="qa-network" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                    Rede
                  </label>
                  <select
                    id="qa-network"
                    value={network}
                    onChange={(e) => setNetwork(e.target.value as SocialNetwork)}
                    className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-2.5 text-[12.5px] text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                  >
                    {SOCIAL_NETWORKS.map((net) => (
                      <option key={net} value={net}>
                        {net}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="qa-format" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                    Formato
                  </label>
                  <select
                    id="qa-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value as PostFormat)}
                    className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-2.5 text-[12.5px] text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                  >
                    {POST_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-status" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Status inicial
                </label>
                <select
                  id="qa-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PostStatus)}
                  className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                >
                  {STATUS_LIST.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Cover Picker */}
              <div className="space-y-1.5">
                <span className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Arte / Capa
                </span>
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {imageOptions.map((img) => {
                    const selected = imageUrl === img.url;
                    return (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setImageUrl(img.url)}
                        aria-label={`Selecionar imagem ${img.label}`}
                        className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                          selected
                            ? 'border-[#C4604F] ring-2 ring-[#C4604F]/30'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-caption" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Legenda
                </label>
                <textarea
                  id="qa-caption"
                  rows={3}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Escreva a legenda do post..."
                  className="w-full rounded-xl border border-[#DFCFC6] bg-white p-3 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] focus:border-[#C4604F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-hashtags" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Hashtags
                </label>
                <input
                  id="qa-hashtags"
                  type="text"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  placeholder="#CestasPersonalizadas #SocialMedia"
                  className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <label htmlFor="qa-category" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Categoria
                </label>
                <select
                  id="qa-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as IdeaCategory)}
                  className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[13px] font-semibold text-[#3E312F] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                >
                  {IDEA_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-hook" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Gancho / anotação
                </label>
                <textarea
                  id="qa-hook"
                  rows={3}
                  value={hook}
                  onChange={(e) => setHook(e.target.value)}
                  placeholder="Ex.: Você sabia que pode montar sua cesta em 2 minutos?"
                  className="w-full rounded-xl border border-[#DFCFC6] bg-white p-3 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-audio" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Áudio em alta (opcional)
                </label>
                <input
                  id="qa-audio"
                  type="text"
                  value={audioNote}
                  onChange={(e) => setAudioNote(e.target.value)}
                  placeholder="Nome ou estilo do áudio"
                  className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="qa-ref" className="text-[11.5px] font-bold text-[#5E4F4D] dark:text-[#D9CBC4]">
                  Link de referência (opcional)
                </label>
                <input
                  id="qa-ref"
                  type="url"
                  value={referenceUrl}
                  onChange={(e) => setReferenceUrl(e.target.value)}
                  placeholder="https://instagram.com/..."
                  className="h-11 w-full rounded-xl border border-[#DFCFC6] bg-white px-3 text-[12.5px] text-[#3E312F] placeholder:text-[#9D8B85] dark:border-[#3A302E] dark:bg-[#241E1D] dark:text-[#F6EEE9]"
                />
              </div>
            </>
          )}

          <div className="pt-2 pb-3">
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#C96857] to-[#A94B3B] text-[14px] font-bold text-white shadow-md shadow-[#C4604F]/25 transition hover:brightness-105 active:scale-[0.98]"
            >
              {mode === 'post' ? 'Salvar no calendário' : 'Salvar ideia'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
