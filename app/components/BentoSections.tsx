"use client";

export function ShoppingListSection() {
  return (
    <section className="section">
      <div className="wrap bento-two">
        <div>
          <div className="section-tag">Smart Shopping List Manager</div>
          <h2 style={{ marginBottom: 16 }}>Never buy what&apos;s already in the fridge.</h2>
          <p className="sub" style={{ marginBottom: 0 }}>The list auto-generates from what&apos;s running low, and quietly drops anything you already have stocked.</p>
        </div>
        <div className="shop-list">
          <div className="shop-item have"><div className="shop-check">✓</div><span className="item-name">Tomatoes</span><span className="shop-tag">In pantry</span></div>
          <div className="shop-item have"><div className="shop-check">✓</div><span className="item-name">Rice</span><span className="shop-tag">In pantry</span></div>
          <div className="shop-item need"><div className="shop-check"></div><span className="item-name">Milk</span><span className="shop-tag">Auto-added</span></div>
          <div className="shop-item need"><div className="shop-check"></div><span className="item-name">Eggs</span><span className="shop-tag">Auto-added</span></div>
          <div className="shop-item need"><div className="shop-check"></div><span className="item-name">Coconut</span><span className="shop-tag">Auto-added</span></div>
        </div>
      </div>
    </section>
  );
}

export function WasteTrackingSection() {
  const bars = [
    { h: 88, v: "3.1kg", l: "Apr" },
    { h: 72, v: "2.6kg", l: "May" },
    { h: 54, v: "1.9kg", l: "Jun" },
    { h: 38, v: "1.3kg", l: "Jul" },
    { h: 24, v: "0.8kg", l: "Aug" },
  ];
  return (
    <section className="section">
      <div className="wrap bento-two">
        <div className="dash-mock" style={{ order: 2 }}>
          <div className="section-tag">Food Waste Tracking</div>
          <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, margin: "8px 0 24px" }}>Monthly waste report</h3>
          <div className="waste-chart">
            {bars.map((b) => (
              <div className="waste-bar-col" key={b.l}>
                <div className="waste-bar" style={{ height: b.h }}></div>
                <div className="waste-bar-val">{b.v}</div>
                <div className="waste-bar-label">{b.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ order: 1 }}>
          <div className="section-tag">Food Waste Tracking System</div>
          <h2 style={{ marginBottom: 16 }}>Waste, trending down and visible.</h2>
          <p className="sub" style={{ marginBottom: 0 }}>Every discarded item gets logged, then rolled up into a monthly report — so progress from using the alerts is something you can actually see.</p>
        </div>
      </div>
    </section>
  );
}

export function FamilySharingSection() {
  return (
    <section className="section">
      <div className="wrap bento-two">
        <div>
          <div className="section-tag">Family Sharing Mode</div>
          <h2 style={{ marginBottom: 16 }}>One pantry, everyone in the house.</h2>
          <p className="sub" style={{ marginBottom: 24 }}>Shared access means every family member sees the same live pantry — no more two people buying milk on the same day.</p>
        </div>
        <div className="dash-mock">
          <div className="family-avatars">
            <div className="avatar" style={{ background: "var(--leaf)" }}>A</div>
            <div className="avatar" style={{ background: "var(--turmeric)" }}>S</div>
            <div className="avatar" style={{ background: "#8B5E3C" }}>N</div>
            <div className="avatar" style={{ background: "var(--ripe)" }}>+2</div>
          </div>
          <div className="family-note">
            <div className="dot-warn"></div>
            <div><b>Duplicate purchase prevented:</b> Amma just added &quot;Rice&quot; to the shopping list — Nirosha already has 2kg logged in the pantry.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
