const days = [
  ["2026-11-09", "10:00", 4], ["2026-11-10", "10:00", 3], ["2026-11-12", "18:00", 3],
  ["2026-11-16", "10:00", 4], ["2026-11-17", "10:00", 3], ["2026-11-18", "17:00", 3],
  ["2026-11-23", "10:00", 4], ["2026-11-24", "10:00", 3], ["2026-11-26", "17:00", 3],
  ["2026-12-01", "10:00", 3], ["2026-12-03", "18:00", 3],
  // New December availability: 10:00–12:00 and 17:00–19:00, except 14 Dec all day and 16 Dec morning.
  ["2026-12-10", "10:00", 3], ["2026-12-10", "17:00", 3],
  ["2026-12-11", "10:00", 3], ["2026-12-11", "17:00", 3],
  ["2026-12-12", "10:00", 3], ["2026-12-12", "17:00", 3],
  ["2026-12-13", "10:00", 3], ["2026-12-13", "17:00", 3],
  ["2026-12-15", "10:00", 3], ["2026-12-15", "17:00", 3],
  ["2026-12-16", "17:00", 3],
  ["2026-12-17", "10:00", 3], ["2026-12-17", "17:00", 3],
  ["2026-12-18", "10:00", 3], ["2026-12-18", "17:00", 3],
  ["2026-12-19", "10:00", 3], ["2026-12-19", "17:00", 3],
  ["2026-12-20", "10:00", 3], ["2026-12-20", "17:00", 3],
  ["2026-12-21", "10:00", 3], ["2026-12-21", "17:00", 3],
  ["2026-12-22", "10:00", 3], ["2026-12-22", "17:00", 3],
  // Disponibilités validées le 25 décembre (heure belge).
  ["2026-12-28", "18:00", 3],
  ["2026-12-29", "10:00", 1],
  ["2026-12-29", "19:00", 1],
  ["2026-12-30", "13:00", 3],
  ["2027-01-03", "10:00", 3],
  ["2027-01-03", "16:00", 3],
  ["2027-01-04", "10:00", 3],
  ["2027-01-04", "16:00", 3],
  ["2027-01-05", "10:00", 3],
  ["2027-01-05", "16:00", 3],
  ["2027-01-06", "10:00", 3],
  ["2027-01-06", "16:00", 3],
  ["2027-01-07", "10:00", 3],
  ["2027-01-07", "16:00", 3],
  ["2027-01-08", "10:00", 3],
  ["2027-01-08", "16:00", 3],
] as const;

const weekday = new Intl.DateTimeFormat("fr-BE", {
  timeZone: "Europe/Brussels", weekday: "long", month: "long", day: "numeric",
});
const clock = new Intl.DateTimeFormat("fr-BE", {
  timeZone: "Europe/Brussels", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export const slots = days.flatMap(([day, first, count]) =>
  Array.from({ length: count }, (_, index) => {
    // These dates are all on Brussels winter time (+01:00).
    const start = Date.parse(day + "T" + first + ":00+01:00") + index * 45 * 60_000;
    return { id: new Date(start).toISOString(), day: weekday.format(start),
      hours: clock.format(start) + " – " + clock.format(start + 30 * 60_000) };
  })
);

/** Manually held windows protect overlapping 30-minute slots. */
export const manuallyHeldWindows = [
  {
    id: "marie-noelle-baeke-2026-12-15",
    start: "2026-12-15T09:00:00.000Z",
    end: "2026-12-15T11:00:00.000Z",
    title: "Plage bloquée · Marie-Noëlle Baeke",
    note: "Demande du 9 décembre : mardi 15 entre 10 h et 12 h (heure belge). Horaire exact à confirmer.",
  },
  {
    id: "indisponibilite-2026-12-22",
    start: "2026-12-22T14:00:00.000Z",
    end: "2026-12-22T23:00:00.000Z",
    title: "Plage indisponible",
    note: "Indisponibilité à partir de 15 h (heure belge).",
  },
] as const;

export const isManuallyHeld = (slot: { id: string }) => {
  const start = Date.parse(slot.id);
  const end = start + 30 * 60_000;
  return manuallyHeldWindows.some(hold => start < Date.parse(hold.end) && end > Date.parse(hold.start));
};

export const methods = { telephone: "Appel téléphonique", whatsapp: "Appel vidéo WhatsApp" } as const;
export type InterviewSlot = (typeof slots)[number];
