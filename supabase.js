(function () {
  const SUPABASE_URL = "https://irqrgrxekuuqyluizbni.supabase.co";
  const SUPABASE_KEY = "sb_publishable_AQwOU-08S07Bf5Jz_AOBgg_EGoXQ98g";

  async function insert(table, row) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${SUPABASE_KEY}`,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(row)
      });
      if (!res.ok) {
        const errText = await res.text();
        console.error("Supabase insert failed:", table, res.status, errText);
        return false;
      }
      return true;
    } catch (err) {
      console.warn("Supabase sync skipped:", err);
      return false;
    }
  }

  window.AadyaSupabase = { SUPABASE_URL, insert };
})();
