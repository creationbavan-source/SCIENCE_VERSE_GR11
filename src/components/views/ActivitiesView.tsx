import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, FlaskConical } from 'lucide-react';
import { TEXTBOOK_ACTIVITIES, TEXTBOOK_ASSIGNMENTS, TEXTBOOK_DIAGRAMS } from '../../data/activitiesAndDiagrams';
import { useProgress } from '../../store/useProgressStore';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';

export const ActivitiesView: React.FC = () => {
  const { state, completeActivity, completeAssignment } = useProgress();
  const [tab, setTab] = useState<'activities' | 'assignments'>('activities');
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>({});
  const [activityChoices, setActivityChoices] = useState<Record<string, number>>({});
  const [activityFeedback, setActivityFeedback] = useState<Record<string, boolean>>({});
  const [revealedAssignments, setRevealedAssignments] = useState<Record<string, boolean>>({});
  const [studentDrafts, setStudentDrafts] = useState<Record<string, string>>({});

  const toggleMaterial = (key: string) => {
    setCheckedMaterials((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleVerifyActivity = (actId: string, correctIndex: number) => {
    setActivityFeedback((prev) => ({ ...prev, [actId]: true }));
    if (activityChoices[actId] === correctIndex) {
      completeActivity(actId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Practical Syllabus · Activities {state.completedActivities.length}/3 · Assignments{' '}
            {state.completedAssignments.length}/2
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Textbook Activities & Assignments
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-white/10 self-start">
          <button
            type="button"
            onClick={() => setTab('activities')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap ${
              tab === 'activities' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Practical Activities (1.1–1.3)
          </button>
          <button
            type="button"
            onClick={() => setTab('assignments')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap ${
              tab === 'assignments' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Assignments (1.1–1.2)
          </button>
        </div>
      </div>

      {tab === 'activities' ? (
        <div className="space-y-6">
          {TEXTBOOK_ACTIVITIES.map((act) => {
            const done = state.completedActivities.includes(act.id);
            const diagram = TEXTBOOK_DIAGRAMS.find((d) => d.id === act.relatedFigure);
            const submitted = activityFeedback[act.id];
            const isCorrect = activityChoices[act.id] === act.interactiveCheck.correctIndex;

            return (
              <div
                key={act.id}
                className="bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold">
                      <FlaskConical className="w-4 h-4" />
                      {act.code}
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1">{act.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      <span className="font-semibold text-slate-200">Objective:</span> {act.objective}
                    </p>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      Completed (+45 XP)
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 space-y-4">
                    {/* Interactive Materials Checklist */}
                    <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-2">
                      <div className="text-xs font-semibold text-amber-300">
                        Materials Required (Check off as you prepare)
                      </div>
                      <div className="space-y-1.5">
                        {act.materials.map((mat, idx) => {
                          const key = `${act.id}-mat-${idx}`;
                          const checked = !!checkedMaterials[key];
                          return (
                            <label
                              key={key}
                              className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleMaterial(key)}
                                className="mt-0.5 accent-emerald-400"
                              />
                              <span className={checked ? 'line-through text-slate-500' : ''}>
                                {mat}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Method */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-cyan-300">Method</div>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-decimal list-inside">
                        {act.method.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Expected Observations & Conclusion */}
                    <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/25 space-y-2">
                      <div className="text-xs font-semibold text-emerald-300">
                        Expected Observations & Conclusion
                      </div>
                      <ul className="space-y-1 text-xs text-slate-300">
                        {act.expectedObservations.map((obs, idx) => (
                          <li key={idx}>• {obs}</li>
                        ))}
                      </ul>
                      <p className="text-xs text-emerald-200 pt-1 font-medium">
                        Conclusion: {act.conclusion}
                      </p>
                    </div>
                  </div>

                  {/* Diagram + Practical Verification */}
                  <div className="lg:col-span-5 space-y-4">
                    {diagram && <DiagramSVGRenderer diagram={diagram} showLabels compact />}

                    <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3">
                      <div className="text-xs font-semibold text-emerald-300">
                        Practical Observation Check (+45 XP)
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-white">
                        {act.interactiveCheck.question}
                      </p>
                      <div className="space-y-1.5">
                        {act.interactiveCheck.options.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setActivityChoices((prev) => ({ ...prev, [act.id]: idx }));
                              setActivityFeedback((prev) => ({ ...prev, [act.id]: false }));
                            }}
                            className={`w-full text-left p-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                              activityChoices[act.id] === idx
                                ? 'bg-cyan-500/20 border-cyan-400 text-white'
                                : 'bg-slate-950/70 border-white/10 text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleVerifyActivity(act.id, act.interactiveCheck.correctIndex)
                        }
                        className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                      >
                        Verify Observation
                      </button>
                      {submitted && (
                        <p className={`text-xs ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
                          {isCorrect
                            ? act.interactiveCheck.explanation
                            : 'Not quite — review the method and observations above and retry.'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          {TEXTBOOK_ASSIGNMENTS.map((asg) => {
            const done = state.completedAssignments.includes(asg.id);
            const revealed = !!revealedAssignments[asg.id];

            return (
              <div
                key={asg.id}
                className="bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-violet-300 font-semibold">
                      <ClipboardCheck className="w-4 h-4" />
                      {asg.code}
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1">{asg.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">{asg.prompt}</p>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      Completed (+55 XP)
                    </span>
                  )}
                </div>

                {/* Interactive Student Draft Table */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-cyan-300">
                    Your Comparison Table Workspace (Fill key points before checking model answer)
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-white/10">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-900 text-slate-200">
                        <tr>
                          {asg.headers.map((h, i) => (
                            <th key={i} className="p-3 font-semibold border-b border-white/10">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 bg-[#070b16]">
                        {asg.rowFeatures.map((feat, rIdx) => (
                          <tr key={rIdx}>
                            <td className="p-3 font-medium text-white w-48">{feat}</td>
                            {asg.headers.slice(1).map((_, cIdx) => {
                              const cellKey = `${asg.id}-${rIdx}-${cIdx}`;
                              return (
                                <td key={cIdx} className="p-2">
                                  <input
                                    type="text"
                                    value={studentDrafts[cellKey] ?? ''}
                                    onChange={(e) =>
                                      setStudentDrafts((prev) => ({
                                        ...prev,
                                        [cellKey]: e.target.value,
                                      }))
                                    }
                                    placeholder="Type textbook feature..."
                                    className="w-full px-2.5 py-1.5 rounded bg-slate-900 border border-white/10 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                                  />
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setRevealedAssignments((prev) => ({ ...prev, [asg.id]: true }));
                      completeAssignment(asg.id);
                    }}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                  >
                    Compare with Model Answer & Marking Points (+55 XP)
                  </button>
                </div>

                {revealed && (
                  <div className="space-y-4 pt-2 border-t border-white/10">
                    <div className="overflow-x-auto rounded-xl border border-emerald-500/30">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-emerald-950/50 text-emerald-200">
                          <tr>
                            {asg.headers.map((h, i) => (
                              <th key={i} className="p-3 font-semibold border-b border-emerald-500/20">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 bg-[#060d18]">
                          {asg.modelRows.map((mr, rIdx) => (
                            <tr key={rIdx}>
                              <td className="p-3 font-medium text-white">{mr.feature}</td>
                              {mr.values.map((val, vIdx) => (
                                <td key={vIdx} className="p-3 text-slate-200">
                                  {val}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-1.5">
                      <div className="text-xs font-semibold text-amber-300">
                        G.C.E. O/L Marking Points
                      </div>
                      {asg.markingPoints.map((mp, mIdx) => (
                        <div key={mIdx} className="text-xs text-slate-300">
                          • {mp}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
