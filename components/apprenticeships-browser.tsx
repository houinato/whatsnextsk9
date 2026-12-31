"use client";

import { useMemo, useState } from "react";
import { EmployerCard } from "@/components/employer-card";
import {
  uniqueAreas,
  uniqueSectors,
  type Employer,
  type OpportunityCategory,
} from "@/lib/employers";

type OpportunityFilter = "all" | OpportunityCategory;

export function ApprenticeshipsBrowser({
  employers,
  initialOpportunity = "all",
}: {
  employers: Employer[];
  initialOpportunity?: OpportunityFilter;
}) {
  const [opportunity, setOpportunity] = useState<OpportunityFilter>(initialOpportunity);
  const [sector, setSector] = useState("all");
  const [area, setArea] = useState("all");

  const sectors = useMemo(() => uniqueSectors(employers), [employers]);
  const areas = useMemo(() => uniqueAreas(employers), [employers]);

  const results = useMemo(() => {
    return employers.filter((employer) => {
      if (opportunity === "apprenticeship_only") {
        if (employer.category !== "apprenticeship_only" && employer.category !== "both") return false;
      } else if (opportunity === "work_experience_only") {
        if (employer.category !== "work_experience_only" && employer.category !== "both") return false;
      } else if (opportunity === "both") {
        if (employer.category !== "both") return false;
      }
      if (sector !== "all" && employer.sector !== sector) return false;
      if (area !== "all" && employer.area_group !== area) return false;
      return true;
    });
  }, [area, employers, opportunity, sector]);

  return (
    <div className="directory-browser">
      <form className="apprenticeship-filters" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor="opportunity-type">Opportunity type</label>
          <select
            id="opportunity-type"
            value={opportunity}
            onChange={(event) => setOpportunity(event.target.value as OpportunityFilter)}
          >
            <option value="all">All opportunity types</option>
            <option value="apprenticeship_only">Apprenticeship</option>
            <option value="work_experience_only">Work experience</option>
            <option value="both">Both</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="employer-sector">Sector</label>
          <select id="employer-sector" value={sector} onChange={(event) => setSector(event.target.value)}>
            <option value="all">All sectors</option>
            {sectors.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="employer-area">Area</label>
          <select id="employer-area" value={area} onChange={(event) => setArea(event.target.value)}>
            <option value="all">All areas</option>
            {areas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </form>

      <p className="muted" role="status">
        {results.length === 1 ? "1 listing" : `${results.length} listings`}
      </p>

      {results.length > 0 ? (
        <ul className="directory-list">
          {results.map((employer) => (
            <li key={employer.id}>
              <EmployerCard employer={employer} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-card">
          <p>No listings match those filters. Try another opportunity type, sector or area.</p>
        </div>
      )}
    </div>
  );
}
