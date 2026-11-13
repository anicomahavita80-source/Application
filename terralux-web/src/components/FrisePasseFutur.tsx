import { useState, useEffect } from "react";
import { CloudRain, Thermometer, AlertCircle, Table, LineChart, Calendar, ShieldAlert } from "lucide-react";
import { fetchHistorique, fetchPrevisions } from "../api/client";
import type { HistoriqueClimatique, PrevisionSaisonniere } from "../api/types";
import { useI18n } from "../hooks/useI18n";

interface FrisePasseFuturProps {
  lat: number;
  lon: number;
}

export default function FrisePasseFutur({ lat, lon }: FrisePasseFuturProps) {
  const { t } = useI18n();
  const [historique, setHistorique] = useState<HistoriqueClimatique | null>(null);
  const [previsions, setPrevisions] = useState<PrevisionSaisonniere | null>(null);
  const [modeTableau, setModeTableau] = useState(false);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    let actif = true;
    setChargement(true);
    Promise.all([fetchHistorique(lat, lon), fetchPrevisions(lat, lon)])
      .then(([h, p]) => {
        if (actif) {
          setHistorique(h);
          setPrevisions(p);
        }
      })
      .finally(() => {
        if (actif) setChargement(false);
      });

    return () => {
      actif = false;
    };
  }, [lat, lon]);

  if (chargement) {
    return (
      <div className="bg-white rounded-3xl p-6 border border-slate-200 text-center text-sm text-slate-500 animate-pulse">
        Chargement des séries historiques et de la projection saisonnière...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-slate-900">
            <Calendar className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h3 className="text-lg font-bold">{t("frise.titre")}</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            {t("frise.explication")}
          </p>
        </div>

        {/* Bouton alternative accessible */}
        <button
          type="button"
          onClick={() => setModeTableau(!modeTableau)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 self-start sm:self-auto min-h-[40px]"
        >
          {modeTableau ? (
            <>
              <LineChart className="w-4 h-4 text-emerald-700" />
              <span>Afficher le visuel graphique</span>
            </>
          ) : (
            <>
              <Table className="w-4 h-4 text-slate-600" />
              <span>{t("frise.tableauAlt")}</span>
            </>
          )}
        </button>
      </div>

      {/* Vue 1 : Tableau accessible pour lecteurs d'écran & conformité WCAG */}
      {modeTableau ? (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-xs text-left text-slate-700">
              <caption className="p-3 font-semibold text-slate-900 bg-slate-50 border-b border-slate-200 text-left">
                Projection saisonnière : intervalles d'incertitude (pluviométrie et températures)
              </caption>
              <thead className="bg-slate-100 text-slate-700 uppercase font-semibold">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Période</th>
                  <th scope="col" className="px-4 py-2.5">Pluie min (mm)</th>
                  <th scope="col" className="px-4 py-2.5">Pluie médiane</th>
                  <th scope="col" className="px-4 py-2.5">Pluie max (mm)</th>
                  <th scope="col" className="px-4 py-2.5">Temp min (°C)</th>
                  <th scope="col" className="px-4 py-2.5">Temp médiane</th>
                  <th scope="col" className="px-4 py-2.5">Temp max (°C)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {previsions?.series.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <th scope="row" className="px-4 py-2 font-medium text-slate-900">{s.mois}</th>
                    <td className="px-4 py-2">{s.pluieMin}</td>
                    <td className="px-4 py-2 font-semibold text-blue-700">{s.pluieMediane}</td>
                    <td className="px-4 py-2">{s.pluieMax}</td>
                    <td className="px-4 py-2">{s.tempMin}°</td>
                    <td className="px-4 py-2 font-semibold text-amber-700">{s.tempMediane}°</td>
                    <td className="px-4 py-2">{s.tempMax}°</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Vue 2 : Rendu graphique visuel avec zone d'incertitude (barres d'intervalles) */
        <div className="space-y-6">
          {/* Bloc A : Projection saisonnière avec zone d'incertitude */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <CloudRain className="w-4 h-4 text-blue-600" />
                {t("frise.futur")} : Pluviométrie mensuelle probable
              </span>
              <span className="text-slate-400">Pluie min / médiane / max</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {previsions?.series.map((s, idx) => {
                const hauteurMax = 180; // référence max en pixels
                const pctMin = Math.min(100, (s.pluieMin / 400) * 100);
                const pctMed = Math.min(100, (s.pluieMediane / 400) * 100);
                const pctMax = Math.min(100, (s.pluieMax / 400) * 100);

                return (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between items-center text-center space-y-2 hover:bg-slate-100/70 transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-800">{s.mois}</span>

                    {/* Jauge d'incertitude visuelle */}
                    <div className="relative w-12 h-28 bg-slate-200 rounded-lg overflow-hidden flex flex-col justify-end">
                      {/* Intervalle d'incertitude total (zone claire) */}
                      <div
                        className="w-full bg-blue-200/90 absolute bottom-0 transition-all rounded-t-sm"
                        style={{ height: `${pctMax}%` }}
                        title={`Intervalle probable : ${s.pluieMin} à ${s.pluieMax} mm`}
                      ></div>
                      {/* Médiane attendue (barre foncée) */}
                      <div
                        className="w-full bg-blue-600 absolute bottom-0 transition-all rounded-t-sm"
                        style={{ height: `${pctMed}%` }}
                      ></div>
                      {/* Ligne repère minimum */}
                      <div
                        className="w-full h-1 bg-blue-900 absolute"
                        style={{ bottom: `${pctMin}%` }}
                      ></div>
                    </div>

                    <div className="text-[11px] text-slate-600 font-medium leading-tight">
                      <span className="text-blue-800 font-bold block">{s.pluieMediane} mm</span>
                      <span className="text-slate-400">[{s.pluieMin} - {s.pluieMax}]</span>
                    </div>

                    <div className="text-[10px] text-amber-700 font-medium flex items-center gap-0.5 pt-1 border-t border-slate-200 w-full justify-center">
                      <Thermometer className="w-3 h-3" />
                      <span>{s.tempMediane}°C</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bloc B : Événements climatiques historiques passés */}
          {historique?.evenements && historique.evenements.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>{t("frise.secheresse")} & événements passés documentés</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {historique.evenements.map((evt, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-rose-50/60 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-950"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold">{evt.type}</span>
                        <span className="text-slate-500 font-medium">{evt.date}</span>
                      </div>
                      <p className="text-slate-700 mt-1 leading-normal">{evt.description}</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">
                        Source : {evt.source}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
