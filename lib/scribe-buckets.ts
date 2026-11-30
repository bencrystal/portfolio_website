import { scribeDb } from "@/lib/scribe-db";

// Bucket rows as every client sees them. `archived` is a third, rare
// state next to Side (`hidden`) and Private (`quiet`): an archived bucket
// keeps its todos but drops out of every list, count, grid, drop target,
// routing match, and AI pool until it is restored from web Settings.
export type BucketRow = {
  id: string;
  name: string;
  position: number;
  hidden: boolean;
  quiet: boolean;
  color: string | null;
  aliases: string | null;
  archived: boolean;
};

// Selecting * (rather than naming the column) keeps the API working on a
// database that has not run the archived migration yet: the flag simply
// reads as false everywhere.
export async function allBuckets(): Promise<{ data: BucketRow[] | null; error: { message: string } | null }> {
  const { data, error } = await scribeDb.from("buckets").select("*").order("position", { ascending: true });
  if (error || !data) return { data: null, error };
  return {
    data: data.map((b) => ({
      id: b.id,
      name: b.name,
      position: b.position,
      hidden: b.hidden === true,
      quiet: b.quiet === true,
      color: b.color ?? null,
      aliases: b.aliases ?? null,
      archived: b.archived === true,
    })),
    error: null,
  };
}

// Buckets that are still in play: what routing, suggestions, repo
// matching, and every reader of the todos payload should see.
export async function activeBuckets(): Promise<BucketRow[]> {
  const { data } = await allBuckets();
  return (data ?? []).filter((b) => !b.archived);
}

// Shape sent to clients; archived is dropped since nothing active ever
// carries it set.
export function publicBucket(b: BucketRow) {
  const { archived: _archived, ...rest } = b;
  return rest;
}
