"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/lib/api";
import ProductCard from "@/components/ProductCard/ProductCard";


type SortKey = "recommended" | "newest" | "popular" | "price-desc" | "price-asc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "RECOMMENDED" },
  { value: "newest",      label: "NEWEST FIRST" },
  { value: "popular",     label: "POPULAR" },
  { value: "price-desc",  label: "PRICE : HIGH TO LOW" },
  { value: "price-asc",   label: "PRICE : LOW TO HIGH" },
];

function sortProducts(products: Product[], key: SortKey): Product[] {
  const copy = [...products];
  if (key === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (key === "price-asc")  return copy.sort((a, b) => a.price - b.price);
  if (key === "popular")    return copy.sort((a, b) => b.rating.count - a.rating.count);
  if (key === "newest")     return copy.sort((a, b) => b.id - a.id);
  return copy;
}


const FILTER_SECTIONS = [
  { title: "IDEAL FOR",     options: ["Men", "Women", "Baby & Kids"] },
  { title: "OCCASION",      options: ["Casual", "Formal", "Party", "Sports"] },
  { title: "WORK",          options: ["Office", "Home", "Outdoor"] },
  { title: "FABRIC",        options: ["Cotton", "Silk", "Linen", "Polyester"] },
  { title: "SEGMENT",       options: ["Luxury", "Premium", "Value"] },
  { title: "SUITABLE FOR",  options: ["Summer", "Winter", "All Season"] },
  { title: "RAW MATERIALS", options: ["Organic", "Recycled", "Natural"] },
  { title: "PATTERN",       options: ["Solid", "Printed", "Striped", "Floral"] },
];


export default function ProductSection({ products }: { products: Product[] }) {
  const [filterVisible, setFilterVisible] = useState(true);
  const [sortKey, setSortKey]             = useState<SortKey>("recommended");
  const [sortOpen, setSortOpen]           = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({ "IDEAL FOR": true });
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [customizable, setCustomizable]   = useState(false);

  const sorted = useMemo(() => sortProducts(products, sortKey), [products, sortKey]);
  const currentLabel = SORT_OPTIONS.find((o) => o.value === sortKey)?.label ?? "RECOMMENDED";

  const toggleAccordion = (title: string) =>
    setOpenAccordions((p) => ({ ...p, [title]: !p[title] }));

  const toggleOption = (section: string, option: string) =>
    setSelectedFilters((p) => {
      const cur = p[section] ?? [];
      return {
        ...p,
        [section]: cur.includes(option) ? cur.filter((o) => o !== option) : [...cur, option],
      };
    });

  const selectionLabel = (section: string) => {
    const sel = selectedFilters[section] ?? [];
    return sel.length === 0 ? "All" : sel.join(", ");
  };

  return (
    <>
      
      <div className="product-toolbar">
        
        <div className="toolbar-desktop container">
          <div style={{ display: "flex", alignItems: "center", gap: "66px" }}>
            <span className="item-count">
              {products.length * 171} ITEMS
            </span>
            <button
              className="filter-toggle"
              onClick={() => setFilterVisible((v) => !v)}
              aria-expanded={filterVisible}
              type="button"
            >
              {filterVisible ? (
                <>
                  <svg width="7" height="11" viewBox="0 0 7 11" fill="none" aria-hidden="true">
                    <path d="M6 1L1 5.5L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  HIDE FILTER
                </>
              ) : (
                <>
                  <svg width="7" height="11" viewBox="0 0 7 11" fill="none" aria-hidden="true">
                    <path d="M1 1L6 5.5L1 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  SHOW FILTER
                </>
              )}
            </button>
          </div>
          <div className="toolbar-right">
            <div className="sort-wrap">
              <button
                className="sort-trigger"
                onClick={() => setSortOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                type="button"
              >
                {currentLabel}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              {sortOpen && (
                <ul className="sort-menu" role="listbox">
                  {SORT_OPTIONS.map((opt) => (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={sortKey === opt.value}
                      className={`sort-item${sortKey === opt.value ? " sort-item--active" : ""}`}
                      tabIndex={0}
                      onClick={() => { setSortKey(opt.value); setSortOpen(false); }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setSortKey(opt.value);
                          setSortOpen(false);
                        }
                      }}
                    >
                      {sortKey === opt.value && <span aria-hidden="true">✓ </span>}
                      {opt.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        
        <div className="toolbar-mobile">
          <button className="toolbar-mobile-btn" aria-label="Open filters" type="button">
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true">
              <path d="M0 1H16M3 5.5H13M6 10H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            FILTER
          </button>
          <span className="toolbar-mobile-divider" aria-hidden="true" />
          <div className="toolbar-mobile-sort">
            <button
              className="toolbar-mobile-btn"
              onClick={() => setSortOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              type="button"
            >
              {currentLabel}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            {sortOpen && (
              <ul className="sort-menu sort-menu--mobile" role="listbox">
                {SORT_OPTIONS.map((opt) => (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={sortKey === opt.value}
                    className={`sort-item${sortKey === opt.value ? " sort-item--active" : ""}`}
                    tabIndex={0}
                    onClick={() => { setSortKey(opt.value); setSortOpen(false); }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setSortKey(opt.value);
                        setSortOpen(false);
                      }
                    }}
                  >
                    {sortKey === opt.value && <span aria-hidden="true">✓ </span>}
                    {opt.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      
      <section className="product-content">
        <div className="container">
          <div className={`product-layout${filterVisible ? "" : " no-filter"}`}>
            
            {filterVisible && (
              <aside className="filter-sidebar" aria-label="Product filters">
                <label className="filter-check">
                  <input
                    type="checkbox"
                    checked={customizable}
                    onChange={(e) => setCustomizable(e.target.checked)}
                  />
                  <span>CUSTOMIZABLE</span>
                </label>
                <hr className="filter-hr" />

                {FILTER_SECTIONS.map((sec) => (
                  <div key={sec.title} className="filter-block">
                    <button
                      className="filter-block-header"
                      onClick={() => toggleAccordion(sec.title)}
                      aria-expanded={!!openAccordions[sec.title]}
                      type="button"
                    >
                      <span className="filter-block-label">
                        <span className="filter-block-title">{sec.title}</span>
                        <span className="filter-block-sub">{selectionLabel(sec.title)}</span>
                      </span>
                      <svg
                        className={`filter-chevron${openAccordions[sec.title] ? " open" : ""}`}
                        width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true"
                      >
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>

                    {openAccordions[sec.title] && (
                      <div className="filter-options">
                        <button
                          className="unselectall-btn"
                          onClick={() => setSelectedFilters((p) => ({ ...p, [sec.title]: [] }))}
                          type="button"
                        >
                          Unselect all
                        </button>
                        {sec.options.map((opt) => (
                          <label key={opt} className="filter-check">
                            <input
                              type="checkbox"
                              checked={(selectedFilters[sec.title] ?? []).includes(opt)}
                              onChange={() => toggleOption(sec.title, opt)}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    )}
                    <hr className="filter-hr" />
                  </div>
                ))}
              </aside>
            )}

            
            <div
              className={`product-grid${filterVisible ? " cols-3" : " cols-4"}`}
              aria-label="Products"
            >
              {sorted.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
