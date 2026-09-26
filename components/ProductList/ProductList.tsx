"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/lib/api";
import ProductCard from "@/components/ProductCard/ProductCard";
import Filter from "@/components/Filter/Filter";

const SORT_OPTIONS = [
  { value: "recommended", label: "RECOMMENDED" },
  { value: "newest", label: "NEWEST FIRST" },
  { value: "popular", label: "POPULAR" },
  { value: "price-high-low", label: "PRICE : HIGH TO LOW" },
  { value: "price-low-high", label: "PRICE : LOW TO HIGH" },
];

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const [filterVisible, setFilterVisible] = useState(true);
  const [sortValue, setSortValue] = useState("recommended");
  const [sortOpen, setSortOpen] = useState(false);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    switch (sortValue) {
      case "price-high-low":
        return copy.sort((a, b) => b.price - a.price);
      case "price-low-high":
        return copy.sort((a, b) => a.price - b.price);
      case "popular":
        return copy.sort((a, b) => b.rating.count - a.rating.count);
      case "newest":
        return copy.sort((a, b) => b.id - a.id);
      default:
        return copy;
    }
  }, [products, sortValue]);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortValue)?.label ?? "RECOMMENDED";

  return (
    <div className="plp-wrapper">
      
      <div className="plp-toolbar">
        <span className="item-count">{products.length * 171} ITEMS</span>

        <div className="toolbar-controls">
          
          <button
            className="filter-toggle-btn desktop-only"
            onClick={() => setFilterVisible(!filterVisible)}
            aria-expanded={filterVisible}
            aria-controls="filter-sidebar"
          >
            {filterVisible ? (
              <>
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
                  <path d="M7 1L1 6L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                HIDE FILTER
              </>
            ) : (
              <>
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
                  <path d="M1 1L7 6L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                SHOW FILTER
              </>
            )}
          </button>

          
          <div className="sort-dropdown desktop-only">
            <button
              className="sort-btn"
              onClick={() => setSortOpen(!sortOpen)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              id="sort-button"
            >
              {currentSortLabel}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            {sortOpen && (
              <ul className="sort-menu" role="listbox" aria-labelledby="sort-button">
                {SORT_OPTIONS.map((option) => (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={sortValue === option.value}
                    className={`sort-option ${sortValue === option.value ? "active" : ""}`}
                    onClick={() => {
                      setSortValue(option.value);
                      setSortOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setSortValue(option.value);
                        setSortOpen(false);
                      }
                    }}
                    tabIndex={0}
                  >
                    {sortValue === option.value && <span className="check-mark">✓</span>}
                    {option.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        
        <div className="mobile-toolbar">
          <button className="mobile-toolbar-btn" aria-label="Open filters">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M0 1H16M3 6H13M6 11H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            FILTER
          </button>
          <div className="mobile-toolbar-divider" aria-hidden="true" />
          <button
            className="mobile-toolbar-btn"
            onClick={() => setSortOpen(!sortOpen)}
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
          >
            {currentSortLabel}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          {sortOpen && (
            <ul className="sort-menu mobile-sort-menu" role="listbox">
              {SORT_OPTIONS.map((option) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={sortValue === option.value}
                  className={`sort-option ${sortValue === option.value ? "active" : ""}`}
                  onClick={() => {
                    setSortValue(option.value);
                    setSortOpen(false);
                  }}
                  tabIndex={0}
                >
                  {sortValue === option.value && <span className="check-mark">✓</span>}
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      
      <div className={`plp-content ${filterVisible ? "with-filter" : "no-filter"}`}>
        
        <div id="filter-sidebar">
          <Filter visible={filterVisible} />
        </div>

        
        <section
          className={`product-grid ${filterVisible ? "grid-3col" : "grid-4col"}`}
          aria-label="Products"
        >
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </div>
    </div>
  );
}
