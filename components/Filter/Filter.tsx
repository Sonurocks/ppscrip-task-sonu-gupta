"use client";

import { useState } from "react";

interface AccordionSection {
  title: string;
  options: string[];
}

const accordionSections: AccordionSection[] = [
  { title: "IDEAL FOR", options: ["Men", "Women", "Baby & Kids"] },
  { title: "OCCASION", options: ["Casual", "Formal", "Party", "Sports"] },
  { title: "WORK", options: ["Office", "Home", "Outdoor"] },
  { title: "FABRIC", options: ["Cotton", "Silk", "Linen", "Polyester"] },
  { title: "SEGMENT", options: ["Luxury", "Premium", "Value"] },
  { title: "SUITABLE FOR", options: ["Summer", "Winter", "All Season"] },
  { title: "RAW MATERIALS", options: ["Organic", "Recycled", "Natural"] },
  { title: "PATTERN", options: ["Solid", "Printed", "Striped", "Floral"] },
];

interface FilterProps {
  visible: boolean;
}

export default function Filter({ visible }: FilterProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "IDEAL FOR": true,
  });
  const [customizable, setCustomizable] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});

  if (!visible) return null;

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const toggleOption = (section: string, option: string) => {
    setSelectedOptions((prev) => {
      const current = prev[section] || [];
      const updated = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      return { ...prev, [section]: updated };
    });
  };

  const unselectAll = (section: string) => {
    setSelectedOptions((prev) => ({ ...prev, [section]: [] }));
  };

  const getSelectionLabel = (section: string) => {
    const selected = selectedOptions[section] || [];
    return selected.length === 0 ? "All" : selected.join(", ");
  };

  return (
    <aside className="filter-sidebar" aria-label="Product filters">
      <div className="filter-customizable">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={customizable}
            onChange={(e) => setCustomizable(e.target.checked)}
            aria-label="Customizable products only"
          />
          <span>CUSTOMIZABLE</span>
        </label>
      </div>

      <hr className="filter-divider" />

      {accordionSections.map((section) => (
        <div key={section.title} className="filter-section">
          <button
            className="filter-section-header"
            onClick={() => toggleSection(section.title)}
            aria-expanded={!!openSections[section.title]}
          >
            <div className="filter-section-title-group">
              <span className="filter-section-title">{section.title}</span>
              <span className="filter-section-subtitle">{getSelectionLabel(section.title)}</span>
            </div>
            <svg
              className={`filter-chevron ${openSections[section.title] ? "open" : ""}`}
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              aria-hidden="true"
            >
              <path d="M1 1L6 7L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {openSections[section.title] && (
            <div className="filter-options">
              <button
                className="unselect-all-btn"
                onClick={() => unselectAll(section.title)}
              >
                Unselect all
              </button>
              {section.options.map((option) => (
                <label key={option} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={(selectedOptions[section.title] || []).includes(option)}
                    onChange={() => toggleOption(section.title, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
          <hr className="filter-divider" />
        </div>
      ))}
    </aside>
  );
}
