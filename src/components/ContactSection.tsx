import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Mail,
  MessageSquare,
  Send,
  Share2,
  Linkedin,
  Github,
  MessageCircle,
  MapPin,
  ImagePlus,
  Pin,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import {
  INITIAL_GUESTBOOK_COMMENTS,
  PROFILE_INFO,
  type GuestbookComment,
} from '../data/portfolioData';
import { TRANSLATIONS, type Lang } from '../i18n/translations';
import { getProfileImageUrl } from '../utils/assetLoader';

interface ContactSectionProps {
  lang: Lang;
}

const STORAGE_KEY = 'mohamed_portfolio_guestbook_v1';

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;
  const profileImg = getProfileImageUrl();

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Guestbook state
  const [comments, setComments] = useState<GuestbookComment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestbookComment[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to seeded note
    }
    return INITIAL_GUESTBOOK_COMMENTS;
  });

  const [guestName, setGuestName] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [guestAvatar, setGuestAvatar] = useState<string | undefined>(undefined);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\n${contactMessage.trim()}`
    );

    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
    showToast(t.toastSent);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAvatarError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError(t.maxSize);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGuestAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;

    const nowLabel = new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newComment: GuestbookComment = {
      id: `${Date.now()}`,
      name: guestName.trim(),
      message: guestMessage.trim(),
      avatar: guestAvatar,
      createdAt: nowLabel,
    };

    setComments((prev) => {
      const pinned = prev.filter((c) => c.pinned);
      const others = prev.filter((c) => !c.pinned);
      return [...pinned, newComment, ...others];
    });

    setGuestName('');
    setGuestMessage('');
    setGuestAvatar(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast(t.toastCommentAdded);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="text-gradient-primary text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-purple-400/40 bg-[#0c0824]/95 px-4 py-3 text-sm font-medium text-white shadow-[0_12px_36px_rgba(139,92,246,0.4)] backdrop-blur-xl"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2-Column Glassmorphic Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Get in Touch + Connect With Me */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-gradient-primary text-2xl font-bold sm:text-3xl">
                  {t.getInTouch}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">{t.getInTouchSub}</p>
              </div>
              <Share2 className="h-5 w-5 shrink-0 text-purple-400" />
            </div>

            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={t.yourName}
                  aria-label={t.yourName}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 ps-10 pe-4 text-sm text-white placeholder-slate-500 transition focus:border-purple-500/60 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder={t.yourEmail}
                  aria-label={t.yourEmail}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 ps-10 pe-4 text-sm text-white placeholder-slate-500 transition focus:border-purple-500/60 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div className="relative">
                <MessageSquare className="pointer-events-none absolute top-3.5 start-3.5 h-4 w-4 text-slate-400" />
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={t.yourMessage}
                  aria-label={t.yourMessage}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] py-3 ps-10 pe-4 text-sm text-white placeholder-slate-500 transition focus:border-purple-500/60 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Send className="h-4 w-4" />
                <span>{t.sendMessage}</span>
              </button>
            </form>

            {/* Nested Connect With Me */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-1 w-5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                <h4 className="text-sm font-bold text-white">{t.connectWithMe}</h4>
              </div>

              {/* Full-Width LinkedIn Card */}
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-hover flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A66C2]/20 text-[#38bdf8]">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.letsConnect}</p>
                    <p className="text-xs text-slate-400">{t.onLinkedin}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              {/* 2x2 Grid */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-hover flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-100">
                    <Github className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">GitHub</p>
                    <p className="truncate text-[11px] text-slate-400">
                      {PROFILE_INFO.githubHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-hover flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">WhatsApp</p>
                    <p className="truncate text-[11px] text-slate-400" dir="ltr">
                      {PROFILE_INFO.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="glass-card-hover flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">Email</p>
                    <p className="truncate text-[11px] text-slate-400">{PROFILE_INFO.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">{t.locationLabel}</p>
                    <p className="truncate text-[11px] text-slate-400">
                      {lang === 'ar' ? PROFILE_INFO.locationAr : PROFILE_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Guestbook / Comments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                {t.commentsTitle}{' '}
                <span className="text-purple-400">({comments.length})</span>
              </h3>
            </div>

            <form onSubmit={handlePostComment} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.commentName}
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.commentNamePlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-purple-500/60 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.commentMsg}
                </label>
                <textarea
                  required
                  rows={3}
                  value={guestMessage}
                  onChange={(e) => setGuestMessage(e.target.value)}
                  placeholder={t.commentMsgPlaceholder}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-purple-500/60 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {t.profilePhoto}
                </label>
                <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                    id="guestbook-avatar-upload"
                  />
                  <label
                    htmlFor="guestbook-avatar-upload"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/20"
                  >
                    {guestAvatar ? (
                      <img
                        src={guestAvatar}
                        alt="Avatar preview"
                        className="h-5 w-5 rounded-full object-cover"
                      />
                    ) : (
                      <ImagePlus className="h-4 w-4" />
                    )}
                    <span>{t.choosePhoto}</span>
                  </label>
                  <p className="mt-1.5 text-center text-[11px] text-slate-500">{t.maxSize}</p>
                  {avatarError && (
                    <p className="mt-1 text-center text-[11px] text-rose-400">{avatarError}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Send className="h-4 w-4" />
                <span>{t.postComment}</span>
              </button>
            </form>

            {/* Live Scrollable Comments List */}
            <div className="mt-6 max-h-[290px] space-y-3 overflow-y-auto pe-1">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className={`rounded-2xl border p-4 transition ${
                    comment.pinned
                      ? 'border-purple-500/35 bg-purple-500/[0.07]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {comment.pinned ? (
                      <img
                        src={profileImg}
                        alt={comment.name}
                        className="h-9 w-9 shrink-0 rounded-full border border-purple-400/50 bg-[#0d0924] object-cover object-top"
                      />
                    ) : comment.avatar ? (
                      <img
                        src={comment.avatar}
                        alt={comment.name}
                        className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-400/30 bg-purple-500/20 text-xs font-bold text-purple-200">
                        {comment.name.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-white">{comment.name}</span>
                          {comment.pinned && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/35 bg-purple-500/20 px-2 py-0.5 text-[10px] font-semibold text-purple-200">
                              <Pin className="h-2.5 w-2.5" />
                              Pinned
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{comment.createdAt}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {comment.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
