import React, { useState, useMemo } from 'react';
import { ComparativeTable } from '../Interactive/ComparativeTable';
import { BrainComparisonViewer } from '../Interactive/BrainComparisonViewer';

export function ComparisonWorkspace({ units }) {
  const allTables = useMemo(
    () =>
      units.flatMap((u) =>
        (u.comparativeTables || []).map((t) => ({
          ...t,
          unitId: u.id,
          unitNumber: u.number,
        }))
      ),
    [units]
  );

  const [unitFilter, setUnitFilter] = useState('all');

  const visibleTables = useMemo(
    () =>
      allTables.filter((t) => unitFilter === 'all' || t.unitId === unitFilter),
    [allTables, unitFilter]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#40976D]">
          Zoology Atlas · Side-by-Side Anatomy
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#203B35] dark:text-white">
          Comparative Anatomy Workspace
        </h1>
        <p className="text-sm text-[#657C72] dark:text-[#9DB3A8]">
          Filterable comparison matrices across Pisces, Amphibia, Reptilia, Aves, Mammalia &amp; Protochordates.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setUnitFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
            unitFilter === 'all'
              ? 'bg-[#123E33] text-white border-[#123E33]'
              : 'bg-white dark:bg-[#11211C] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F]'
          }`}
        >
          All Matrices ({allTables.length})
        </button>
        {units
          .filter((u) => u.comparativeTables?.length > 0)
          .map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUnitFilter(u.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                unitFilter === u.id
                  ? 'bg-[#123E33] text-white border-[#123E33]'
                  : 'bg-white dark:bg-[#11211C] text-[#657C72] dark:text-[#9DB3A8] border-[#E0E7E1] dark:border-[#20382F]'
              }`}
            >
              Unit {u.number}: {u.shortTitle}
            </button>
          ))}
      </div>

      <div className="space-y-6">
        {visibleTables.map((tbl) => (
          <ComparativeTable key={tbl.id} tableData={tbl} />
        ))}
        {(unitFilter === 'all' || unitFilter === 'unit-8') && (
          <BrainComparisonViewer />
        )}
      </div>
    </div>
  );
}

export default ComparisonWorkspace;
