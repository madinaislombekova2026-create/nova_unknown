import { Compass, Globe2, Lock, Radio, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { LOST_WORLDS } from '../data/novaData';
import { ExplorerProgress, Language, LostWorld, NavSection } from '../types/nova';
import { isWorldUnlocked } from '../utils/progression';

interface LostWorldsProps {
  progress: ExplorerProgress;
  lang: Language;
  onInspectWorld: (worldId: string) => void;
  onNavigate: (section: NavSection) => void;
}

function PlanetImage({
  world,
  locked,
  lang,
}: {
  world: LostWorld;
  locked: boolean;
  lang: Language;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060913]">
      {!imgError ? (
        <img
          src={world.imageUrl}
          alt={`${world.name[lang]} — ${world.classification[lang]}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            locked ? 'brightness-[0.35] saturate-50' : ''
          }`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0A1124] to-slate-950 p-4 text-center"
          style={{ borderBottom: `1px solid ${world.accentHex}33` }}
        >
          <Globe2 className="h-10 w-10 text-cyan-400/70" />
          <span className="mt-2 font-display text-sm text-slate-300">{world.name[lang]}</span>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/25 to-transparent"
        aria-hidden="true"
      />
      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/55 p-4 text-center backdrop-blur-[2px]">
          <Lock className="h-6 w-6 text-slate-300" />
          <span className="mt-2 font-mono text-xs text-slate-200">
            {world.unlockRequirement.label[lang]}
          </span>
        </div>
      )}
    </div>
  );
}

export function LostWorlds({ progress, lang, onInspectWorld, onNavigate }: LostWorldsProps) {
  const [selectedWorldId, setSelectedWorldId] = useState<string>(LOST_WORLDS[0].id);

  const selectedWorld =
    LOST_WORLDS.find((w) => w.id === selectedWorldId) || LOST_WORLDS[0];
  const selectedUnlocked = isWorldUnlocked(selectedWorld, progress);
  const dossierUnlocked = progress.solvedSignals.includes(selectedWorld.classifiedSignalId);

  const handleSelectWorld = (world: LostWorld) => {
    setSelectedWorldId(world.id);
    if (isWorldUnlocked(world, progress)) {
      onInspectWorld(world.id);
    }
  };

  const unlockedCount = LOST_WORLDS.filter((w) => isWorldUnlocked(w, progress)).length;

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono text-violet-400">
            {lang === 'ru'
              ? `Планетарный обзор · Открыто ${unlockedCount} из ${LOST_WORLDS.length} миров`
              : `Planetary Survey · ${unlockedCount} of ${LOST_WORLDS.length} Worlds Charted`}
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {lang === 'ru' ? 'Затерянные миры' : 'Lost Worlds'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            {lang === 'ru'
              ? 'Изучайте пять аномальных экзопланет, нанесённых на карту дальнего космоса. Набирайте опыт, чтобы открыть новые сектора, и расшифровывайте сигналы для доступа к скрытым досье.'
              : 'Explore five anomalous exoplanets mapped by deep-space arrays. Earn XP to chart distant sectors, and decode each world’s matching signal to unlock its classified surface dossier.'}
          </p>
        </div>

        <div className="font-mono text-xs text-slate-300">
          {lang === 'ru' ? 'Ваш допуск:' : 'Your Clearance:'}{' '}
          <span className="text-cyan-300 font-semibold">{progress.xp} XP</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {LOST_WORLDS.map((world) => {
          const unlocked = isWorldUnlocked(world, progress);
          const selected = world.id === selectedWorld.id;
          const hasDossier = progress.solvedSignals.includes(world.classifiedSignalId);

          return (
            <button
              key={world.id}
              type="button"
              onClick={() => handleSelectWorld(world)}
              className={`group overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selected
                  ? 'border-cyan-400/70 bg-[#0B1224] shadow-[0_0_28px_-6px_rgba(34,211,238,0.35)]'
                  : 'border-slate-800/90 bg-[#080C18]/90 hover:border-slate-600'
              }`}
            >
              <PlanetImage world={world} locked={!unlocked} lang={lang} />

              <div className="p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{world.designation}</span>
                  <span>{world.distanceLy[lang]}</span>
                </div>
                <div className="mt-1 font-display text-base font-semibold text-white truncate">
                  {world.name[lang]}
                </div>
                <div className="mt-1 text-xs text-slate-400 truncate">
                  {world.civilization[lang]}
                </div>
                <div className="mt-3 text-[11px] font-mono">
                  {!unlocked ? (
                    <span className="text-amber-300/90">
                      {lang === 'ru' ? 'Закрыто' : 'Locked'}
                    </span>
                  ) : hasDossier ? (
                    <span className="text-emerald-400">
                      {lang === 'ru' ? '✓ Досье открыто' : '✓ Full Dossier Open'}
                    </span>
                  ) : (
                    <span className="text-cyan-300">
                      {lang === 'ru' ? 'Готово к обзору' : 'Survey Ready'}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <section className="mt-8 nova-glass overflow-hidden rounded-2xl">
        {selectedUnlocked ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-5 min-h-[280px] bg-[#060913]">
              <img
                src={selectedWorld.imageUrl}
                alt={selectedWorld.name[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0A1020]/90"
                aria-hidden="true"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-cyan-300">{selectedWorld.designation}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedWorld.sector[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedWorld.distanceLy[lang]}</span>
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-bold text-white">
                    {selectedWorld.name[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-violet-300">
                    {selectedWorld.classification[lang]} ·{' '}
                    {lang === 'ru' ? 'Цивилизация:' : 'Civilization:'}{' '}
                    {selectedWorld.civilization[lang]}
                  </p>
                </div>

                <Compass className="h-6 w-6 text-cyan-400 shrink-0" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <div className="text-xs text-slate-400">
                    {lang === 'ru' ? 'Профиль атмосферы' : 'Atmospheric Profile'}
                  </div>
                  <div className="mt-1 text-slate-200">{selectedWorld.atmosphere[lang]}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">
                    {lang === 'ru' ? 'Связанный сигнал' : 'Linked Signal Transmission'}
                  </div>
                  <div className="mt-1 font-mono text-cyan-300">
                    {selectedWorld.classifiedSignalId}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {lang === 'ru' ? 'История планеты' : 'Planetary History'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {selectedWorld.shortHistory[lang]}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {lang === 'ru' ? 'Подтверждённые открытия' : 'Confirmed Discoveries'}
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {selectedWorld.discoveries.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#050812] p-5">
                {dossierUnlocked ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                      <span>
                        {lang === 'ru'
                          ? `Секретные данные глубинного зонда открыты (${selectedWorld.classifiedSignalId})`
                          : `Classified Deep-Probe Intel Unlocked (${selectedWorld.classifiedSignalId})`}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
                      <div>
                        <span className="text-slate-400">
                          {lang === 'ru' ? 'Главный артефакт:' : 'Primary Artifact:'}
                        </span>
                        <div className="mt-0.5 font-medium text-white">
                          {selectedWorld.classifiedDossier.artifactName[lang]}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">
                          {lang === 'ru' ? 'Индекс аномалии:' : 'Anomaly Index:'}
                        </span>
                        <div className="mt-0.5 font-mono text-cyan-300">
                          {selectedWorld.classifiedDossier.anomalyIndex[lang]}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">
                          {lang === 'ru' ? 'Координаты:' : 'Coordinates:'}
                        </span>
                        <div className="mt-0.5 font-mono text-slate-200">
                          {selectedWorld.classifiedDossier.surfaceCoordinates[lang]}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200 pt-1">
                      {selectedWorld.classifiedDossier.hiddenTruth[lang]}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                        <Lock className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'ru'
                            ? 'Зашифрованное орбитальное досье'
                            : 'Encrypted Orbital Dossier'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {lang === 'ru'
                          ? `Расшифруйте сигнал ${selectedWorld.classifiedSignalId}, чтобы открыть точные координаты и данные артефакта планеты ${selectedWorld.name[lang]}.`
                          : `Decode signal ${selectedWorld.classifiedSignalId} to decrypt surface coordinates and artifact telemetry for ${selectedWorld.name[lang]}.`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('signals')}
                      className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Radio className="h-3.5 w-3.5" />
                      <span>{lang === 'ru' ? 'Перейти к сигналам' : 'Go to Signals'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <Lock className="h-10 w-10 text-amber-300/80" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              {lang === 'ru'
                ? `Мир ${selectedWorld.name[lang]} пока не нанесён на карту`
                : `${selectedWorld.name[lang]} Is Currently Uncharted`}
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              {selectedWorld.unlockRequirement.label[lang]} ·{' '}
              {lang === 'ru' ? 'Текущий опыт:' : 'Current:'}{' '}
              <span className="font-mono text-cyan-300">{progress.xp} XP</span>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('signals')}
                className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
              >
                {lang === 'ru' ? 'Расшифровать сигналы' : 'Decode Signals for XP'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('campaign')}
                className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
              >
                {lang === 'ru' ? 'Играть в кампанию' : 'Play Story Campaign'}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
