import { Fit, Tick } from './kit.jsx';
import { useTimeline } from './hooks.js';

// Nexus v3, the home screen coming in and then the one thing it is built for: a payment it
// caught on its own (from a bank SMS) lands, and today's number updates without any typing.
// Colours and fonts follow the app's design tokens. Sample data only.

// ms per step: blank, header, today card, month, hold, caught, updated, hold
const STEPS = [350, 450, 1300, 1300, 1400, 1900, 2800, 600];

export default function NexusLive({ player }) {
  const s = useTimeline(STEPS, player, 6);
  const on = (n) => (s >= n && s < 7 ? ' is-in' : '');
  const after = s >= 6 && s < 7;
  const left = s < 2 ? 0 : after ? 54 : 234;
  const used = after ? 600 : 420;
  const month = after ? 19600 : 19420;
  const impulse = after ? 8 : 7;
  const filled = s < 2 ? 0 : after ? 5.6 : 4.3; // of 6 segments
  const animate = !player.reduced;

  return (
    <Fit w={360} h={770} mode="contain" className="nx-fit">
      <div className={`nx${after ? ' nx--easy' : ''}`} aria-hidden="true">
        <div className={`nx__head nx-rise${on(1)}`}>
          <span className="nx__disc">☀</span>
          <span className="nx__hello">
            <small>Thursday, 5 Nov</small>
            <b>Late one. I'm keeping watch</b>
          </span>
          <span className="nx__disc">◉</span>
        </div>
        <div className={`nx__pill nx-rise${on(1)}`}>
          <i /> 3 of this month's 9 want your eye, Boss.
        </div>

        <div className={`nx__today nx-rise${on(2)}`}>
          <div className="nx__todayhead">
            <span>{after ? 'GO EASY TODAY' : 'PLENTY OF ROOM TODAY'}</span>
            <em>estimated</em>
          </div>
          <div className="nx__big">
            <sup>₹</sup>
            <Tick value={left} animate={animate} ms={s === 2 ? 1000 : 700} />
          </div>
          <p className="nx__mood">{after ? 'A tighter day. Small spends only.' : 'A roomy day. Treat yourself a little.'}</p>
          <div className="nx__bar">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} style={{ '--f': Math.max(0, Math.min(1, filled - i)) }} />
            ))}
          </div>
          <small className="nx__used">
            ₹{used} used, ₹{left} left today
          </small>
        </div>

        <div className={`nx__monthhead nx-rise${on(3)}`}>
          <b>November so far</b>
          <b>
            ₹<Tick value={s >= 3 ? month : 0} animate={animate} ms={900} />
          </b>
        </div>
        <div className={`nx__cats nx-rise${on(3)}`}>
          {[
            ['Bills', '6,500', 33, 'nx__cat--bills'],
            ['Planned', '11,570', 60, 'nx__cat--planned'],
            ['Impulse', after ? '1,530' : '1,350', impulse, 'nx__cat--impulse'],
          ].map(([name, amt, pct, cls]) => (
            <div key={name} className={`nx__cat ${cls}${after && name === 'Impulse' ? ' is-hit' : ''}`}>
              <i style={{ height: `${s >= 3 ? Math.max(pct, 6) : 0}%` }} />
              <small>{name}</small>
              <b>₹{amt}</b>
              <strong>{s >= 3 ? pct : 0}%</strong>
            </div>
          ))}
        </div>

        <div className={`nx__next nx-rise${on(3)}`}>
          <div className="nx__nexthead">
            <span>NEXT UP</span>
            <em>See plan</em>
          </div>
          <b>Phone bill in 3 days</b>
          <small>₹599 · on autopay</small>
        </div>

        <div className={`nx__caught${s === 5 ? ' is-in' : ''}${after ? ' is-gone' : ''}`}>
          <span className="nx__logo">S</span>
          <span className="nx__caughtwhat">
            <small>Caught from a bank SMS · 9:41 pm</small>
            <b>Swiggy · ₹180</b>
            <em>Food, impulse. Filed on its own.</em>
          </span>
        </div>

        <nav className={`nx__dock nx-rise${on(1)}`}>
          <span className="nx__home">⌂ Home</span>
          <span className="nx__ico">
            ▤<i>3</i>
          </span>
          <span className="nx__ico">▦</span>
          <span className="nx__ico">▭</span>
        </nav>
        <span className={`nx__add nx-rise${on(1)}`}>+</span>
      </div>
    </Fit>
  );
}
