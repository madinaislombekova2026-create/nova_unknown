import { ArrowRight, BookOpen, FileCheck2, FileLock2, Lock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ARCHIVE_FILES } from '../data/novaData';
import { ArchiveFile, ExplorerProgress, Language, NavSection } from '../types/nova';
import { isArchiveUnlocked } from '../utils/progression';

interface SecretArchiveProps {
  progress: ExplorerProgress;
  lang: Language;
  onReadArchive: (archiveId: string) => void;
  onNavigate: (section: NavSection) => void;
}

const CATEGORY_LABELS: Record<ArchiveFile['category'], { ru: string; en: string }> = {
  'Classified Dossier': { ru: 'Секретное досье', en: 'Classified Dossier' },
  'Intercepted Log': { ru: 'Перехваченный журнал', en: 'Intercepted Log' },
  'Field Report': { ru: 'Полевой отчёт', en: 'Field Report' },
  'Artifact Study': { ru: 'Изучение артефакта', en: 'Artifact Study' },
};

export function SecretArchive({
  progress,
  lang,
  onReadArchive,
  onNavigate,
}: SecretArchiveProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedId, setSelectedId] = useState<string>(ARCHIVE_FILES[0].id);

  const unlockedCount = useMemo(
    () => ARCHIVE_FILES.filter((f) => isArchiveUnlocked(f, progress)).length,
    [progress]
  );

  const filteredFiles = useMemo(() => {
    return ARCHIVE_FILES.filter((file) => {
      const unlocked = isArchiveUnlocked(file, progress);
      if (filter === 'unlocked') return unlocked;
      if (filter === 'locked') return !unlocked;
      return true;
    });
  }, [filter, progress]);

  const activeFile: ArchiveFile =
    ARCHIVE_FILES.find((f) => f.id === selectedId) || filteredFiles[0] || ARCHIVE_FILES[0];
  const activeUnlocked = isArchiveUnlocked(activeFile, progress);
  const isRead = progress.readArchives.includes(activeFile.id);

  const handleSelectFile = (file: ArchiveFile) => {
    setSelectedId(file.id);
    if (isArchiveUnlocked(file, progress)) {
      onReadArchive(file.id);
    }
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400">
            {lang === 'ru'
              ? `Реестр хранилища · Рассекречено ${unlockedCount} из ${ARCHIVE_FILES.length} файлов`
              : `Vault Index · ${unlockedCount} of ${ARCHIVE_FILES.length} Files Declassified`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'Секретный архив' : 'Secret Archive'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Изучайте восстановленные журналы, исследования артефактов и закрытые досье. Засекреченные документы открываются по мере дешифровки сигналов и решения задач.'
              : 'Examine recovered logs, artifact studies, and classified dossiers. Restricted records declassify automatically as you decode signals and solve locks.'}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          {(
            [
              { id: 'all', label: lang === 'ru' ? 'Все файлы' : 'All Files' },
              { id: 'unlocked', label: lang === 'ru' ? 'Рассекречено' : 'Declassified' },
              { id: 'locked', label: lang === 'ru' ? 'Закрыто' : 'Classified' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === tab.id
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filteredFiles.length === 0 ? (
            <div className="nova-glass rounded-xl p-6 text-center text-sm text-slate-400">
              {lang === 'ru'
                ? 'В этой категории пока нет документов.'
                : 'No files match this clearance filter.'}
            </div>
          ) : (
            filteredFiles.map((file) => {
              const unlocked = isArchiveUnlocked(file, progress);
              const read = progress.readArchives.includes(file.id);
              const selected = file.id === activeFile.id;

              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => handleSelectFile(file)}
                  className={`w-full rounded-xl p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? 'nova-glass border-cyan-400/60 shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)]'
                      : 'nova-glass nova-glass-hover opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={unlocked ? 'text-cyan-300' : 'text-slate-500'}>
                      {file.code}
                    </span>
                    {unlocked ? (
                      <span className={read ? 'text-emerald-400' : 'text-cyan-300'}>
                        {read
                          ? lang === 'ru'
                            ? '✓ Изучено'
                            : '✓ Reviewed'
                          : lang === 'ru'
                            ? 'Рассекречено'
                            : 'Declassified'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-300/90">
                        <Lock className="h-3 w-3" />
                        {lang === 'ru' ? 'Закрыто' : 'Locked'}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 font-display text-base font-semibold text-white">
                    {unlocked
                      ? file.title[lang]
                      : lang === 'ru'
                        ? 'Засекреченная запись — требуется допуск'
                        : 'Classified Record — Clearance Required'}
                  </div>

                  <div className="mt-1 text-xs text-slate-400">
                    {CATEGORY_LABELS[file.category][lang]} ·{' '}
                    {unlocked ? file.clearance[lang] : file.unlockCondition.label[lang]}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7">
          <div className="nova-glass rounded-2xl p-6 sm:p-8">
            {activeUnlocked ? (
              <article className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                      <span className="text-cyan-300">{activeFile.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[activeFile.category][lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeFile.dateRecorded}</span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white">
                      {activeFile.title[lang]}
                    </h2>
                    <div className="mt-1 text-xs text-slate-400">
                      {lang === 'ru' ? 'Допуск:' : 'Clearance:'}{' '}
                      <span className="text-emerald-300">{activeFile.clearance[lang]}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    {isRead ? (
                      <>
                        <FileCheck2 className="h-4 w-4" />
                        <span>{lang === 'ru' ? 'Изучено' : 'Logged'}</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="h-4 w-4 text-cyan-400" />
                        <span className="text-cyan-300">
                          {lang === 'ru' ? 'Открыто' : 'Open'}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#050812] p-4 text-sm text-cyan-100">
                  {activeFile.summary[lang]}
                </div>

                <div className="space-y-4">
                  {activeFile.content.map((para, i) => (
                    <p key={i} className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                      {para[lang]}
                    </p>
                  ))}
                </div>

                <div className="rounded-xl border border-violet-500/25 bg-violet-950/20 p-4 font-mono text-xs text-violet-200">
                  {activeFile.hiddenNote[lang]}
                </div>

                {!isRead && (
                  <button
                    type="button"
                    onClick={() => onReadArchive(activeFile.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {lang === 'ru' ? 'Отметить как изученное' : 'Mark Dossier as Reviewed'}
                    </span>
                  </button>
                )}
              </article>
            ) : (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <FileLock2 className="h-11 w-11 text-amber-300/80" />
                <div className="mt-4 font-mono text-xs text-slate-400">{activeFile.code}</div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {lang === 'ru' ? 'Секретный документ запечатан' : 'Classified Document Sealed'}
                </h2>
                <p className="mt-2 max-w-md text-sm text-slate-300">
                  {lang === 'ru' ? 'Условие доступа:' : 'Unlock requirement:'}{' '}
                  <span className="font-medium text-cyan-300">
                    {activeFile.unlockCondition.label[lang]}
                  </span>
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(activeFile.unlockCondition.type === 'puzzle' ? 'decoder' : 'signals')
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
                  >
                    <span>
                      {activeFile.unlockCondition.type === 'puzzle'
                        ? lang === 'ru'
                          ? 'Открыть Дешифратор'
                          : 'Open Mind Decoder'
                        : lang === 'ru'
                          ? 'Открыть Сигналы'
                          : 'Open Unknown Signals'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
