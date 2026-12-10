import { BRANCH_BASE_URLS, type BranchId } from '@/lib/scene/types';

// Scene Cinemas is the only chain the app tracks. VOX was removed in
// December 2026; its rows are deleted by
// supabase/migrations/20261210120000_remove_vox.sql.
export function isSceneBranch(branchId: string): branchId is BranchId {
  return Object.prototype.hasOwnProperty.call(BRANCH_BASE_URLS, branchId);
}

// Display order for every branch-listing UI (the /cinemas page, the
// browse page's cinema filter). Branches missing from this list (only
// if a new branch was added to the DB but not here) sort after every
// listed one, alphabetically by id among themselves, rather than being
// silently dropped.
const BRANCH_DISPLAY_ORDER: BranchId[] = ['cfc', 'district5'];

export function sortBranchesForDisplay<T extends { id: string }>(branches: T[]): T[] {
  return [...branches].sort((a, b) => {
    const rankA = BRANCH_DISPLAY_ORDER.indexOf(a.id as BranchId);
    const rankB = BRANCH_DISPLAY_ORDER.indexOf(b.id as BranchId);
    if (rankA !== -1 && rankB !== -1) return rankA - rankB;
    if (rankA !== -1) return -1;
    if (rankB !== -1) return 1;
    return a.id.localeCompare(b.id);
  });
}
