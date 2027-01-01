"use client";

import { useSyncExternalStore } from "react";
import {
  closingHasPassed,
  employersCheckedOn,
  isClosingSoon,
  isLiveVacancy,
  isoDateInLondon,
  parseClosingInfo,
  type Employer,
} from "@/lib/employers";

function subscribe() {
  return () => {};
}

function getClientToday() {
  return isoDateInLondon(new Date());
}

function getServerToday() {
  return employersCheckedOn;
}

export function VacancyStatus({ employer }: { employer: Employer }) {
  const todayIso = useSyncExternalStore(subscribe, getClientToday, getServerToday);
  const closing = parseClosingInfo(employer);
  const live = isLiveVacancy(employer);
  const soon = isClosingSoon(employer, todayIso);
  const passed = closingHasPassed(employer, todayIso);

  if (live) {
    return (
      <p className="vacancy-note">
        <span className="badge badge-live">Live vacancy</span>
        {closing ? (
          <>
            {" "}
            Closing date: <time dateTime={closing.isoDate}>{closing.label}</time>
            {soon ? <span className="badge badge-soon">Closing soon</span> : null}
            {passed ? <span className="badge badge-closed">Closing date has passed</span> : null}
          </>
        ) : null}
        . Dates change, so check the source page before you apply.
      </p>
    );
  }

  if (!closing) return null;

  return (
    <p className="muted">
      Date noted: <time dateTime={closing.isoDate}>{closing.label}</time>
      {passed ? " (this date has passed)" : ""}. Dates change.
    </p>
  );
}
