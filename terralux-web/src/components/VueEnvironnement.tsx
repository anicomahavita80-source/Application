import { useState, useEffect } from "react";
import { TreePine, Droplets, Leaf, ShieldAlert, BarChart3, Table, Layers } from "lucide-react";
import { fetchIndicateursEnvironnement } from "../api/client";
import type { IndicateursEnvironnement } from "../api/types";
import { useI18n } from "../hooks/useI18n";

export default function VueEnvironnement() {
  const { t } = useI18n();
  const [data, setData] = useState<IndicateursEnvironnement | null>(null);
  const [chargement, setChargement] = useState(true);
  const [modeTableau, setModeTableau] = useState(false);

  useEffect(() => {
    let actif = true;
    setChargement(true);
    fetchIndicateursEnvironnement()
      .then((res) => {
        if (actif) setData(res);
      })
      .finally(() => {
        if (actif) setChargement(false);
      });

    return () => {
      actif = false;
    };
  }, []);

  if (chargement) {
    return (
      <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center text-sm text-slate-500 animate-pulse">
        Chargement des indicateurs écologiques et état des sols...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
              <TreePine className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{t("env.titre")}</h2>
              <p className="text-xs text-slate-500">
                Suivi macro-écologique : sols, bilan carbone, dynamique hydrique et pression pathogène
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setModeTableau(!modeTableau)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors self-start sm:self-auto"
        >
          {modeTableau ? <BarChart3 className="w-4 h-4 text-emerald-700" /> : <Table className="w-4 h-4 text-slate-600" />}
          <span>{modeTableau ? "Mode synthèse visuelle" : "Alternative accessible (tableau)"}</span>
        </button>
      </div>

      {/* Cartes métriques globales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-3xl space-y-1">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-semibold uppercase tracking-wider">Carbone stocké estimé</span>
            <Leaf className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-emerald-950">{data?.carboneStockeTotal}</p>
          <span className="text-[11px] text-emerald-700">Stock organique des 30 premiers centimètres</span>
        </div>

        <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-3xl space-y-1">
          <div className="flex items-center justify-between text-blue-800">
            <span className="text-xs font-semibold uppercase tracking-wider">Réserves hydriques du sol</span>
            <Droplets className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-blue-950">{data?.reservesHydriquesPct}%</p>
          <span className="text-[11px] text-blue-700">Taux de saturation utile SMAP</span>
        </div>

        <div className="p-5 bg-teal-50/70 border border-teal-200 rounded-3xl space-y-1">
          <div className="flex items-center justify-between text-teal-800">
            <span className="text-xs font-semibold uppercase tracking-wider">Végétation saine (NDVI)</span>
            <Layers className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-teal-950">{data?.vegetationSainePct}%</p>
          <span className="text-[11px] text-teal-700">Parcelles sans stress foliaire marqué</span>
        </div>
      </div>

      {/* Détail par zone / région */}
      {modeTableau ? (
        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white">
          <table className="w-full text-xs text-left text-slate-700">
            <caption className="p-4 font-bold text-slate-900 bg-slate-50 border-b border-slate-200 text-left">
              Indicateurs agro-écologiques détaillés par région
            </caption>
            <thead className="bg-slate-100 uppercase font-semibold text-slate-700">
              <tr>
                <th scope="col" className="px-4 py-3">Région</th>
                <th scope="col" className="px-4 py-3">pH Moyen</th>
                <th scope="col" className="px-4 py-3">Carbone (t/ha)</th>
                <th scope="col" className="px-4 py-3">Humidité sol</th>
                <th scope="col" className="px-4 py-3">Stress NDVI</th>
                <th scope="col" className="px-4 py-3">Foyers de maladies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data?.zones.map((z, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <th scope="row" className="px-4 py-2.5 font-bold text-slate-900">{z.region}</th>
                  <td className="px-4 py-2.5">{z.phMoyen}</td>
                  <td className="px-4 py-2.5">{z.carboneTonnesHa} t/ha</td>
                  <td className="px-4 py-2.5 font-semibold text-blue-700">{z.humiditeSolPct}%</td>
                  <td className="px-4 py-2.5">{z.stressNdvi}</td>
                  <td className="px-4 py-2.5 font-bold text-rose-700">{z.foyersActifs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.zones.map((z, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-base">{z.region}</h3>
                {z.foyersActifs > 0 ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {z.foyersActifs} foyers de maladies
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Aucun foyer actif
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block">pH du sol :</span>
                  <span className="font-semibold text-slate-800">{z.phMoyen}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block">Carbone organique :</span>
                  <span className="font-semibold text-emerald-800">{z.carboneTonnesHa} t/ha</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block">Humidité :</span>
                  <span className="font-semibold text-blue-800">{z.humiditeSolPct}%</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block">État végétation :</span>
                  <span className="font-semibold text-slate-800">{z.stressNdvi}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
