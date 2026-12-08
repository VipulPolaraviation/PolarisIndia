/**
 * The worked example in "An answer you can check" — a static picture of a
 * Co-Pilot answer, with numbered pins tying it to the callout list beside it.
 *
 * Fully static, so it stays a server component. The answer text is readable to
 * screen readers on purpose (unlike the hero, which is `role="img"`): it is the
 * substance of the section, not decoration.
 *
 * SOURCE NOTE — the content is written from ORO.FTL.210(a)–(c) of Reg. (EU)
 * 965/2012 Annex III, as amended by Reg. (EU) 83/2014. The handoff asks that
 * this be re-checked against a live Co-Pilot answer in the EASA library before
 * publication; if the substance differs, replace it with the real answer.
 */
export function CopilotAnswerMock() {
  return (
    <figure
      className="cp-window"
      aria-label="Example Co-Pilot answer about EASA rule ORO.FTL.210, with a numbered citation and its source"
    >
      <div className="cp-chrome" aria-hidden="true">
        <span className="cp-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="cp-url">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          copilot.polarisaviation.in
        </span>
        <span className="cp-spacer" />
      </div>

      <div className="cp-thread">
        <div className="cp-scope">
          <span
            aria-hidden="true"
            className="cp-pin"
            style={{ left: "-35px", top: "50%", transform: "translateY(-50%)" }}
          >
            1
          </span>
          <b>EASA</b> · Easy Access Rules for Air Operations
        </div>

        <div className="cp-user">What limits does ORO.FTL.210 set?</div>

        <div className="cp-answer">
          <span aria-hidden="true" className="cp-pin" style={{ left: "-35px", top: 0 }}>
            2
          </span>
          <p>
            ORO.FTL.210 caps the total duty and flight time a crew member may be assigned:
            <span className="cp-cite">1</span>
          </p>
          <ul>
            <li>
              <strong>Duty periods</strong> — 60 hours in any 7 consecutive days, 110 hours in any
              14 and 190 hours in any 28, spread as evenly as practicable.
              <span className="cp-cite">1</span>
            </li>
            <li>
              <strong>Flight time</strong> — 100 hours in any 28 consecutive days, 900 hours in a
              calendar year and 1,000 hours in any 12 consecutive calendar months.
              <span className="cp-cite">1</span>
            </li>
            <li>
              <strong>Post-flight duty</strong> counts as duty; the operator sets its minimum in the
              operations manual.
              <span className="cp-cite">1</span>
            </li>
          </ul>
        </div>

        <div className="cp-sources">
          <span aria-hidden="true" className="cp-pin" style={{ left: "-35px", top: "7px" }}>
            3
          </span>
          <div className="cp-sources-head">Sources · 1</div>
          <div className="cp-src">
            <span className="cp-src-n">1</span>
            <div>
              <p className="cp-src-title">Easy Access Rules for Air Operations</p>
              <p className="cp-src-meta">
                Annex III (Part-ORO) › Subpart FTL › ORO.FTL.210 Flight times and duty periods
              </p>
              <div className="cp-src-links">
                <span>Open source ↗</span>
                <span>Authentic text · EUR-Lex ↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
