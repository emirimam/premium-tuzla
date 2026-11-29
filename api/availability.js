// Returns booked date ranges for the apartment from its Booking.com / Airbnb
// iCal export links. Set ICAL_URLS on Vercel (comma-separated). The links stay
// on the server: they are never sent to the browser.
function day(v) {
  const m = /^(\d{4})(\d{2})(\d{2})/.exec(String(v).trim());
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

function ranges(ics) {
  const out = [];
  const text = ics.replace(/\r?\n[ \t]/g, "");
  for (const ev of text.split("BEGIN:VEVENT").slice(1)) {
    const s = /DTSTART[^:\r\n]*:([^\r\n]+)/.exec(ev);
    const e = /DTEND[^:\r\n]*:([^\r\n]+)/.exec(ev);
    const a = s && day(s[1]), b = e && day(e[1]);
    if (a && b && b > a) out.push([a, b]);
  }
  return out;
}

export default async function handler(req, res) {
  const urls = String(process.env.ICAL_URLS || "").split(",").map((u) => u.trim()).filter((u) => /^https:\/\//.test(u));
  if (!urls.length) return res.status(200).json({ synced: false, busy: [] });

  const results = await Promise.allSettled(
    urls.map((u) => fetch(u, { signal: AbortSignal.timeout(6000) }).then((r) => (r.ok ? r.text() : Promise.reject(r.status))))
  );
  const ok = results.filter((r) => r.status === "fulfilled");
  const busy = ok.flatMap((r) => ranges(r.value));

  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
  return res.status(200).json({ synced: ok.length > 0, feeds: urls.length, loaded: ok.length, busy });
}
