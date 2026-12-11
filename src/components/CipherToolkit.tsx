import { ChevronDown, ChevronUp, KeyRound } from 'lucide-react';
import { useState } from 'react';
import { Language } from '../types/nova';

const RU_ALPHABET = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
const EN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function CipherToolkit({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(3);

  const alphabet = lang === 'ru' ? RU_ALPHABET : EN_ALPHABET;
  const len = alphabet.length;

  return (
    <div className="nova-glass rounded-xl p-4 sm:p-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <KeyRound className="h-4 w-4 text-cyan-400 shrink-0" />
          <div>
            <span className="font-display text-sm font-semibold text-white">
              {lang === 'ru'
                ? 'Криптографическая таблица (33 буквы)'
                : 'Cryptographic Reference Table (26 Letters)'}
            </span>
            <span className="hidden sm:inline text-slate-500 mx-2">·</span>
            <span className="hidden sm:inline text-xs text-slate-400">
              {lang === 'ru'
                ? 'Индексы 1–33, сдвиг Цезаря и зеркальный алфавит Атбаш'
                : 'A1Z26 index, Caesar shift preview, and Atbash mirror lookup'}
            </span>
          </div>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
        )}
      </button>

      {open && (
        <div className="mt-4 border-t border-slate-800 pt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-300">
              {lang === 'ru'
                ? `Предпросмотр сдвига (Цезарь +${shift % len}):`
                : `Interactive Shift Preview (Caesar +${shift % len}):`}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShift((s) => (s - 1 + len) % len)}
                className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-cyan-400/50"
              >
                -1
              </button>
              <span className="font-mono text-xs text-cyan-300 w-24 text-center">
                {lang === 'ru' ? `Сдвиг +${shift % len}` : `Shift +${shift % len}`}
              </span>
              <button
                type="button"
                onClick={() => setShift((s) => (s + 1) % len)}
                className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-cyan-400/50"
              >
                +1
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse font-mono text-xs">
              <tbody>
                <tr className="border-b border-slate-800/80 text-slate-400">
                  <td className="py-1.5 pr-3 text-slate-500">
                    {lang === 'ru' ? 'Индекс' : 'Index'}
                  </td>
                  {alphabet.map((_, i) => (
                    <td key={i} className="px-1 py-1.5 text-center">
                      {i + 1}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/80 text-white font-semibold">
                  <td className="py-1.5 pr-3 text-slate-500 font-normal">
                    {lang === 'ru' ? 'Исходн.' : 'Plain'}
                  </td>
                  {alphabet.map((ch) => (
                    <td key={ch} className="px-1 py-1.5 text-center">
                      {ch}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-slate-800/80 text-cyan-300">
                  <td className="py-1.5 pr-3 text-slate-500">+{shift % len}</td>
                  {alphabet.map((_, i) => (
                    <td key={i} className="px-1 py-1.5 text-center">
                      {alphabet[(i + shift) % len]}
                    </td>
                  ))}
                </tr>
                <tr className="text-violet-300">
                  <td className="py-1.5 pr-3 text-slate-500">
                    {lang === 'ru' ? 'Зеркало' : 'Mirror'}
                  </td>
                  {alphabet.map((_, i) => (
                    <td key={i} className="px-1 py-1.5 text-center">
                      {alphabet[len - 1 - i]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
