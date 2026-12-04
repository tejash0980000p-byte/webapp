(function () {
  const SUPABASE_URL = "https://irqrgrxekuuqyluizbni.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlycXJncnhla3V1cXlsdWl6Ym5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNjQ2OTMsImV4cCI6MjExMTk0MDY5M30.7PkEw2Htt6ipp4rpvUGB8oL0fGZ9na5Fn-Utps_c-yA";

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
