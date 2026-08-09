import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { FeedItem } from "@/lib/feed-data";

export type BookmarkRow = {
  id: string;
  item_id: string;
  kind: string;
  title: string;
  source: string | null;
  url: string | null;
  thumbnail: string | null;
  created_at: string;
};

export function useBookmarks(userId: string | undefined) {
  const [rows, setRows] = useState<BookmarkRow[]>([]);
  const [loading, setLoading] = useState(Boolean(userId));

  const refresh = useCallback(async () => {
    if (!userId) {
      setRows([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from("bookmarks")
      .select("id,item_id,kind,title,source,url,thumbnail,created_at")
      .order("created_at", { ascending: false });
    setRows((data as BookmarkRow[]) ?? []);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (item: FeedItem) => {
      if (!userId) return;
      const existing = rows.find((r) => r.item_id === item.id);
      if (existing) {
        setRows((prev) => prev.filter((r) => r.item_id !== item.id));
        await supabase.from("bookmarks").delete().eq("id", existing.id);
        return;
      }
      const { data } = await supabase
        .from("bookmarks")
        .insert({
          user_id: userId,
          item_id: item.id,
          kind: item.type,
          title: item.title,
          source: item.source,
          url: item.url,
          thumbnail: item.image ?? null,
        })
        .select("id,item_id,kind,title,source,url,thumbnail,created_at")
        .single();
      if (data) setRows((prev) => [data as BookmarkRow, ...prev]);
    },
    [rows, userId],
  );

  const remove = useCallback(async (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    await supabase.from("bookmarks").delete().eq("id", id);
  }, []);

  const isSaved = useCallback((itemId: string) => rows.some((r) => r.item_id === itemId), [rows]);

  return { bookmarks: rows, loading, toggle, remove, isSaved, refresh };
}

export type AlertRow = {
  id: string;
  fixture_id: string;
  label: string;
  starts_at: string | null;
};

export function useMatchAlerts(userId: string | undefined) {
  const [rows, setRows] = useState<AlertRow[]>([]);

  const refresh = useCallback(async () => {
    if (!userId) {
      setRows([]);
      return;
    }
    const { data } = await supabase
      .from("match_alerts")
      .select("id,fixture_id,label,starts_at")
      .order("starts_at", { ascending: true });
    setRows((data as AlertRow[]) ?? []);
  }, [userId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const toggle = useCallback(
    async (fixtureId: string, label: string, startsAt?: string | null) => {
      if (!userId) return;
      const existing = rows.find((r) => r.fixture_id === fixtureId);
      if (existing) {
        setRows((prev) => prev.filter((r) => r.id !== existing.id));
        await supabase.from("match_alerts").delete().eq("id", existing.id);
        return;
      }
      const { data } = await supabase
        .from("match_alerts")
        .insert({ user_id: userId, fixture_id: fixtureId, label, starts_at: startsAt ?? null })
        .select("id,fixture_id,label,starts_at")
        .single();
      if (data) setRows((prev) => [...prev, data as AlertRow]);
    },
    [rows, userId],
  );

  const isOn = useCallback((fixtureId: string) => rows.some((r) => r.fixture_id === fixtureId), [rows]);

  return { alerts: rows, toggle, isOn, refresh };
}
