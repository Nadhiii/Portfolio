import { Fit, Tick } from './kit.jsx';
import { useTimeline } from './hooks.js';

// Nandini POS, a sale from first tap to printed bill. A redraw of the real billing screen
// with the same sample menu as the screenshots; no shop details, staff names or real bills.

const MENU = [
  ['Veg Pizza', 120], ['Paneer Pizza', 150], ['Veg Burger', 80], ['Paneer Burger', 100], ['Veg Roll', 70],
  ['Paneer Roll', 90], ['Filter Coffee', 20], ['Masala Tea', 15], ['Vanilla Cup', 20], ['Chocolate Cup', 25],
];
const PRICE = Object.fromEntries(MENU);

// ms per step: empty, pizza, coffee, coffee +1, tea, UPI, save, printed, cleared
const STEPS = [1100, 1100, 1000, 900, 1100, 900, 650, 3000, 700];
const TAP = { 1: 'Veg Pizza', 2: 'Filter Coffee', 4: 'Masala Tea' };

function linesAt(s) {
  if (s === 0 || s >= 8) return [];
  const out = [['Veg Pizza', 1]];
  if (s >= 2) out.push(['Filter Coffee', s >= 3 ? 2 : 1]);
  if (s >= 4) out.push(['Masala Tea', 1]);
  return out;
}

const money = (n) => n.toFixed(2);
// On a phone, show the right part of the counter: the last tiles and the whole bill.
const NARROW = { below: 620, x: 560, w: 720 };

export default function PosSale({ player }) {
  const s = useTimeline(STEPS, player, 5);
  const lines = linesAt(s);
  const total = lines.reduce((t, [n, q]) => t + PRICE[n] * q, 0);
  const count = lines.reduce((t, [, q]) => t + q, 0);
  const upi = s >= 5 && s < 8;
  const printed = s === 7;
  const billNo = s >= 8 ? 143 : 142;
  const status = printed ? `Bill ${billNo} saved` : TAP[s] ? `${TAP[s]} added` : s === 3 ? 'Filter Coffee × 2' : '';
  const animate = !player.reduced;

  return (
    <Fit w={1280} h={720} narrow={NARROW}>
      <div className="pos" aria-hidden="true">
        <header className="pos__top">
          <span className="pos__logo">N</span>
          <span className="pos__brand">
            <b>Nandini POS</b>
            <small>Counter</small>
          </span>
          <span className="pos__spacer" />
          <span className="pos__chip">
            <small>Who is billing</small>
            <b>Cashier</b>
          </span>
          <span className="pos__chip pos__chip--online"><i /> Online</span>
          <span className="pos__lang">
            <b>EN</b>
            <span>ಕನ್ನಡ</span>
          </span>
        </header>

        <div className="pos__body">
          <nav className="pos__nav">
            <span className="is-on">Billing</span>
            <span>Bills</span>
            <span>Day close</span>
            <small>ADMIN</small>
            <span>Dashboard</span>
            <span>Products</span>
            <span>Expenses</span>
            <span>Reports</span>
            <span>Staff</span>
            <span>Settings</span>
          </nav>

          <main className="pos__main">
            <div className="pos__tabs">
              <span className="pos__billtab">
                <b>
                  <i>1</i> Counter <em>BILLING NOW</em>
                </b>
                <small>
                  {count} {count === 1 ? 'item' : 'items'} · ₹ <Tick value={total} animate={animate} ms={350} />
                </small>
              </span>
              <span className="pos__newbill">+ New bill <kbd>F2</kbd></span>
            </div>
            <div className="pos__panel">
              <div className="pos__scan">Scan a barcode, or type a name or code</div>
              <p className={`pos__status${status ? ' is-on' : ''}`} key={status}>{status ? `✓ ${status}` : ' '}</p>
              <div className="pos__grid">
                {MENU.map(([name, price]) => (
                  <span key={name} className={`pos__tile${TAP[s] === name ? ' is-tap' : ''}`}>
                    <i />
                    <span>{name}</span>
                    <b>₹ {money(price)}</b>
                  </span>
                ))}
              </div>
            </div>
          </main>

          <aside className="pos__cart">
            <div className="pos__carthead">
              <small>Billing now</small>
              <b>Counter</b>
              <span>
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            </div>
            <ul className="pos__lines">
              {lines.map(([name, qty]) => (
                <li key={name} className="pos__line">
                  <span className="pos__lname">
                    {name}
                    <small>₹ {money(PRICE[name])}</small>
                  </span>
                  <span className="pos__step">
                    <span>−</span>
                    <b key={qty} className={qty > 1 ? 'is-bump' : ''}>{qty}</b>
                    <span className={s === 3 && name === 'Filter Coffee' ? 'is-tap' : ''}>+</span>
                  </span>
                  <span className="pos__amt">{money(PRICE[name] * qty)}</span>
                </li>
              ))}
              {!lines.length && <li className="pos__empty">This bill is empty. Scan a barcode or tap an item.</li>}
            </ul>
            <div className="pos__foot">
              <div className="pos__sub">
                <span>Subtotal</span>
                <span>{money(total)}</span>
              </div>
              <div className="pos__total">
                <span>Total</span>
                <b>
                  ₹ <Tick value={total} animate={animate} ms={450} format={(n) => money(n)} />
                </b>
              </div>
              <div className="pos__modes">
                <span className={upi ? '' : 'is-on'}>Cash</span>
                <span className={upi ? 'is-on' : ''}>UPI</span>
                <span>Card</span>
                <span>Split</span>
              </div>
              <div className="pos__actions">
                <span>Hold</span>
                <span className="pos__clear">Clear bill</span>
                <span className={`pos__save${s === 6 ? ' is-tap' : ''}${!lines.length ? ' is-off' : ''}`}>✓ Save bill <kbd>F8</kbd></span>
              </div>
            </div>

            <div className={`pos__printer${printed ? ' is-out' : ''}`}>
            <div className="pos__paper">
            <div className="pos__receipt">
              <p className="pos__rc">TAX INVOICE</p>
              <p className="pos__rc">Bill {142} · UPI</p>
              <hr />
              {linesAt(5).map(([name, qty]) => (
                <p key={name} className="pos__rl">
                  <span>{qty} × {name}</span>
                  <span>{money(PRICE[name] * qty)}</span>
                </p>
              ))}
              <hr />
              <p className="pos__rl pos__rl--total">
                <span>TOTAL</span>
                <span>₹ 175.00</span>
              </p>
              <hr />
              <p className="pos__rc">Thank you. Visit again.</p>
            </div>
            </div>
            </div>
          </aside>
        </div>
        <div className={`pos__toast${printed ? ' is-on' : ''}`}>✓ Saved · printing the bill</div>
      </div>
    </Fit>
  );
}
