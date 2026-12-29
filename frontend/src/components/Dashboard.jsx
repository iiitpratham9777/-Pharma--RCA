import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboard, invActions, loadInvestigation, uiActions } from '../slices';
import { StatusPill, when } from './ui';

export default function Dashboard() {
  const d = useDispatch();
  const data = useSelector((s) => s.lists.dashboard);
  useEffect(() => { d(fetchDashboard()); }, [d]);
  const cards = data && [
    ['Total investigations', data.total, 'All records'],
    ['Drafts', data.drafts, 'In progress'],
    ['Pending review', data.pending_review, 'Needs attention'],
    ['Reviewed', data.reviewed, 'Completed review'],
    ['CAPA proposals', data.proposed_capas, 'Awaiting review'],
    ['Open CAPAs', data.open_capas, 'Active actions'],
    ['Overdue CAPAs', data.overdue_capas, 'Past due'],
  ];
  return (
    <section className="page dashboard-page">
      <div className="dash-topline"><span className="eyebrow"><i /> QUALITY INTELLIGENCE</span><span className="live-label"><span /> Local workspace</span></div>
      <section className="dash-hero">
        <div className="hero-copy">
          <span className="hero-kicker">PHARMARCA / INVESTIGATIONS</span>
          <h1>Turn every deviation<br />into clearer action.</h1>
          <p>Bring evidence, root cause analysis, and CAPA review together in one focused workspace.</p>
          <button className="btn hero-cta" onClick={() => { d(invActions.newInvestigation()); d(uiActions.go('new')); }}>Start an investigation <span aria-hidden="true">?</span></button>
          <div className="hero-foot"><span className="hero-foot-mark">?</span><span>Evidence first <b>·</b> Human reviewed</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="capsule-stage">
            <div className="capsule-shadow" />
            <div className="capsule">
              <div className="cap cap-left"><span>Rx</span></div><div className="cap cap-right"><span>RCA</span></div>
              <div className="cap-seam" />
            </div>
            <div className="capsule-highlight" />
          </div>
          <div className="art-tag tag-top"><span className="tag-dot" /> TRACEABLE <b>01</b></div>
          <div className="art-tag tag-bottom">QUALITY SYSTEMS <span>?</span></div>
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
        </div>
      </section>

      <div className="dash-section-head"><div><span className="section-index">01 / OVERVIEW</span><h2>Investigation pulse</h2></div><span className="muted section-note">A live view of your quality workflow</span></div>
      {!data ? <div className="dash-loading"><span className="spin" /> Loading workspace figures…</div> : (
        <>
          <div className="stats dash-stats">
            {cards.map(([label, value, note], i) => <div key={label} className={'stat dash-stat dash-stat-' + i + (label.startsWith('Overdue') && value > 0 ? ' warn' : '')}>
              <div className="stat-top"><span>{label}</span><span className="stat-index">0{i + 1}</span></div><b>{value}</b><small>{note}</small><div className="stat-accent" />
            </div>)}
          </div>
          <div className="dash-section-head recent-head"><div><span className="section-index">02 / ACTIVITY</span><h2>Recently updated</h2></div><span className="muted section-note">Your latest investigation records</span></div>
          {data.recent.length === 0 ? (
            <div className="empty dash-empty"><span className="empty-symbol">+</span><div><strong>Your workspace is ready.</strong><p>No investigations yet. Start with an incident report or upload a PDF to create your first record.</p></div><button className="link" onClick={() => { d(invActions.newInvestigation()); d(uiActions.go('new')); }}>Create first investigation ?</button></div>
          ) : (
            <div className="table-wrap"><table className="tbl"><thead><tr><th>ID</th><th>Investigation</th><th>Status</th><th>Last updated</th></tr></thead>
              <tbody>{data.recent.map((r) => (
                <tr key={r.id} className="click" onClick={() => d(loadInvestigation(r.id))}>
                  <td className="record-code">{r.code}</td><td className="record-title">{r.title}</td><td><StatusPill s={r.status} /></td><td>{when(r.updated_at)}</td>
                </tr>))}</tbody></table></div>
          )}
        </>
      )}
    </section>
  );
}
