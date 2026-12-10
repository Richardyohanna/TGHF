import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../services/supabase";
import { listPublicImpacts } from "../services/impactService";
import type { Impact } from "../types/impact";

export const usePublicImpacts = () => {
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await listPublicImpacts();
        if (active) setImpacts(data);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load published impacts.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    const channel = supabase
      ?.channel("published-impacts")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "impacts" },
        () => void load(),
      )
      .subscribe();

    return () => {
      active = false;
      if (channel) void supabase?.removeChannel(channel);
    };
  }, []);

  return { impacts, loading, error, isConfigured: isSupabaseConfigured };
};
