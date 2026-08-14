"use client";
import { useState } from "react";
import { useI18n } from "./i18n";

type Item = { id: string; label: string; shelf: string };

const INITIAL: Item[] = [
  { id: "milk", label: "🥛 Milk", shelf: "top" },
  { id: "cheese", label: "🧀 Cheese", shelf: "top" },
  { id: "rice", label: "🍚 Cooked rice", shelf: "middle" },
  { id: "spinach", label: "🥬 Spinach", shelf: "middle" },
  { id: "tomato", label: "🍅 Tomato", shelf: "crisper" },
  { id: "carrot", label: "🥕 Carrot", shelf: "crisper" },
  { id: "banana", label: "🍌 Banana", shelf: "door" },
  { id: "eggs", label: "🥚 Eggs", shelf: "door" },
];

const SHELVES = [
  { key: "top", label: "Top shelf" },
  { key: "middle", label: "Middle shelf" },
  { key: "crisper", label: "Crisper drawer" },
];

export default function DigitalTwinFridge() {
  const { t } = useI18n();
  const [items, setItems] = useState<Item[]>(INITIAL);
  const [dragId, setDragId] = useState<string | null>(null);
  const [pickedUp, setPickedUp] = useState<string | null>(null);
  const [dragOverShelf, setDragOverShelf] = useState<string | null>(null);

  const moveItem = (id: string, shelf: string) => {
    setItems((its) => its.map((i) => (i.id === id ? { ...i, shelf } : i)));
  };

  const handlePlace = (shelf: string) => {
    if (pickedUp) {
      moveItem(pickedUp, shelf);
      setPickedUp(null);
    }
  };

  return (
    <section className="section" id="digital-twin">
      <div className="wrap">
        <div className="fridge-shell">
          <div className="section-tag">{t("fridgeTag")}</div>
          <h2 style={{ fontFamily: "'Fraunces',serif", color: "var(--ink)" }}>{t("fridgeHeadline")}</h2>
          <p className="sub" style={{ color: "rgba(243,236,225,0.6)", marginTop: 8 }}>
            A live model of your fridge and pantry. Drag an item to a different shelf, or click an item then click a shelf to place it.
          </p>
          <div className="fridge-body">
            <div className="fridge-shelves">
              {SHELVES.map((shelf) => (
                <div
                  key={shelf.key}
                  className={`fridge-shelf ${dragOverShelf === shelf.key ? "drag-over" : ""}`}
                  tabIndex={0}
                  role="button"
                  aria-label={`${shelf.label}, click to place picked-up item here`}
                  onDragOver={(e) => { e.preventDefault(); setDragOverShelf(shelf.key); }}
                  onDragLeave={() => setDragOverShelf(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragId) moveItem(dragId, shelf.key);
                    setDragOverShelf(null);
                    setDragId(null);
                  }}
                  onClick={() => handlePlace(shelf.key)}
                >
                  <div className="fridge-shelf-label">{shelf.label}</div>
                  {items.filter((i) => i.shelf === shelf.key).map((i) => (
                    <div
                      key={i.id}
                      className={`fridge-item ${dragId === i.id ? "dragging" : ""} ${pickedUp === i.id ? "picked-up" : ""}`}
                      draggable
                      tabIndex={0}
                      role="button"
                      aria-label={`${i.label}, click to pick up`}
                      onDragStart={() => setDragId(i.id)}
                      onDragEnd={() => setDragId(null)}
                      onClick={(e) => { e.stopPropagation(); setPickedUp(pickedUp === i.id ? null : i.id); }}
                    >
                      {i.label}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div
              className={`fridge-door ${dragOverShelf === "door" ? "drag-over" : ""}`}
              tabIndex={0}
              role="button"
              aria-label="Door bin, click to place picked-up item here"
              onDragOver={(e) => { e.preventDefault(); setDragOverShelf("door"); }}
              onDragLeave={() => setDragOverShelf(null)}
              onDrop={(e) => {
                e.preventDefault();
                if (dragId) moveItem(dragId, "door");
                setDragOverShelf(null);
                setDragId(null);
              }}
              onClick={() => handlePlace("door")}
            >
              <div className="fridge-shelf-label">Door bin</div>
              {items.filter((i) => i.shelf === "door").map((i) => (
                <div
                  key={i.id}
                  className={`fridge-item ${dragId === i.id ? "dragging" : ""} ${pickedUp === i.id ? "picked-up" : ""}`}
                  draggable
                  tabIndex={0}
                  role="button"
                  aria-label={`${i.label}, click to pick up`}
                  onDragStart={() => setDragId(i.id)}
                  onDragEnd={() => setDragId(null)}
                  onClick={(e) => { e.stopPropagation(); setPickedUp(pickedUp === i.id ? null : i.id); }}
                >
                  {i.label}
                </div>
              ))}
            </div>
          </div>
          <div className="fridge-hint">
            {pickedUp ? "Item picked up — click a shelf to place it." : "Drag any item card into a different zone, or click to pick it up — it stays there for this session."}
          </div>
        </div>
      </div>
    </section>
  );
}

export function UseFirstSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="use-first">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("useFirstTag")}</div>
          <h2>{t("useFirstHeadline")}</h2>
          <p className="sub" style={{ marginTop: 8 }}>Based on what&apos;s in the fridge above — the app prioritizes so you don&apos;t have to check every item yourself.</p>
        </div>
        <div className="use-first-grid">
          <div className="use-first-col use-first-red">
            <div className="use-first-head"><span className="use-first-dot"></span> Use today</div>
            <div className="use-first-item">🍚 Cooked rice</div>
            <div className="use-first-item">🥬 Spinach</div>
          </div>
          <div className="use-first-col use-first-orange">
            <div className="use-first-head"><span className="use-first-dot"></span> Use tomorrow</div>
            <div className="use-first-item">🍅 Tomato</div>
            <div className="use-first-item">🍌 Banana</div>
          </div>
          <div className="use-first-col use-first-green">
            <div className="use-first-head"><span className="use-first-dot"></span> Can wait</div>
            <div className="use-first-item">🥛 Milk</div>
            <div className="use-first-item">🧀 Cheese</div>
            <div className="use-first-item">🥕 Carrot</div>
            <div className="use-first-item">🥚 Eggs</div>
          </div>
        </div>
      </div>
    </section>
  );
}
