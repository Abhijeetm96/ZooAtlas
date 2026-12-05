import React from 'react';
import { Microscope, Video, ExternalLink } from 'lucide-react';
import { FormattedText } from '../common/FormattedText';

export function QuickSpecCard({ specs = [], title = 'ZooHub Quick-Spec Profile', videoQuery = '' }) {
  if (!specs.length && !videoQuery) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
            <Microscope className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            <FormattedText text={title} />
          </h3>
        </div>

        {videoQuery && (
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(videoQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
          >
            <Video className="w-3.5 h-3.5" />
            YouTube Video Lectures
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {specs.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {specs.map((sp, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 px-3 py-2"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                {sp.label}
              </div>
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-0.5 leading-snug">
                <FormattedText text={sp.value} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QuickSpecCard;
