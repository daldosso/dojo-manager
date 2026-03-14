import Link from "next/link";

async function fetchDojos() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/dojos`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return (await res.json()) as {
    id: string;
    name: string;
    city?: string | null;
  }[];
}

export default async function HomePage() {
  const dojos = await fetchDojos();

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <h2 className="text-lg font-semibold">Benvenuto in Dojo Manager</h2>
        <p className="mt-1 text-sm text-slate-300">
          Questo è lo scheletro iniziale del gestionale per palestre e dojo. Da
          qui potrai gestire sedi, iscritti, corsi e molto altro.
        </p>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Dojo recenti (demo)
          </h3>
          <Link
            href="#"
            className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
          >
            Gestisci dojo
          </Link>
        </div>

        {dojos.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            Nessun dojo trovato. Aggiungine uno tramite le API del backend.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {dojos.map((dojo) => (
              <li
                key={dojo.id}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 text-sm"
              >
                <div>
                  <p className="font-medium text-slate-50">{dojo.name}</p>
                  {dojo.city && (
                    <p className="text-xs text-slate-400">{dojo.city}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

