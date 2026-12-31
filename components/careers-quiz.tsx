"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FIND_AN_APPRENTICESHIP_URL,
  categoryLabel,
  employerPath,
} from "@/lib/employers";
import {
  buildQuizResult,
  questionsForSection,
  quiz,
  type QuizAnswers,
} from "@/lib/quiz";

type Step = "intro" | "question" | "results";

export function CareersQuiz() {
  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [error, setError] = useState("");

  const question = quiz.questions[index];
  const section = quiz.sections.find((item) => item.id === question?.section);
  const selected = question ? (answers[question.id] ?? []) : [];
  const result = useMemo(() => (step === "results" ? buildQuizResult(answers) : null), [answers, step]);

  function toggleAnswer(answerId: string) {
    if (!question) return;
    setError("");
    setAnswers((current) => {
      const existing = current[question.id] ?? [];
      if (question.max_choices === 1) {
        return { ...current, [question.id]: [answerId] };
      }
      if (existing.includes(answerId)) {
        return { ...current, [question.id]: existing.filter((id) => id !== answerId) };
      }
      if (existing.length >= question.max_choices) {
        setError(`Pick up to ${question.max_choices}. Unselect one if you want to change your answer.`);
        return current;
      }
      return { ...current, [question.id]: [...existing, answerId] };
    });
  }

  function goNext() {
    if (!question) return;
    if ((answers[question.id] ?? []).length === 0) {
      setError("Choose at least one answer to continue.");
      return;
    }
    setError("");
    if (index >= quiz.questions.length - 1) {
      setStep("results");
      return;
    }
    setIndex((value) => value + 1);
  }

  function goBack() {
    setError("");
    if (index === 0) {
      setStep("intro");
      return;
    }
    setIndex((value) => value - 1);
  }

  function retake() {
    setAnswers({});
    setIndex(0);
    setError("");
    setStep("intro");
  }

  if (step === "intro") {
    return (
      <div className="quiz-panel">
        <p>{quiz.privacy}</p>
        <p className="muted">{quiz.audience}</p>
        <ol className="quiz-sections">
          {quiz.sections.map((item) => (
            <li key={item.id}>
              <strong>{item.title}.</strong> {questionsForSection(item.id).length} questions.
            </li>
          ))}
        </ol>
        <button className="button button-inline" type="button" onClick={() => setStep("question")}>
          Start the quiz
        </button>
      </div>
    );
  }

  if (step === "results" && result) {
    return (
      <div className="quiz-results" aria-live="polite">
        <h2>{quiz.result_copy.heading}</h2>
        <p>{quiz.result_copy.intro}</p>
        {result.areas.map((area, areaIndex) => (
          <section key={area.tagId} className="quiz-area" aria-labelledby={`area-${area.tagId}`}>
            <h3 id={`area-${area.tagId}`}>
              {areaIndex + 1}. {area.title}
            </h3>
            <p>{area.copy}</p>
            {area.filledFromFallback ? (
              <p className="muted">
                Fewer than three local employers are tagged for this area, so nearby matches from the wider list
                are shown as well.
              </p>
            ) : null}
            <ul className="plain-list">
              {area.employers.map(({ employer }) => (
                <li key={`${area.tagId}-${employer.id}`}>
                  <strong>{employer.organisation}</strong>, {employer.town}: {employer.opportunity_types.join(", ")}{" "}
                  ({categoryLabel(employer.category)}).{" "}
                  <a href={employer.source_url} rel="noopener noreferrer">
                    {quiz.result_copy.apply_label}
                  </a>
                  {" · "}
                  <Link href={employerPath(employer.id)}>View listing</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {result.usedFallback ? (
          <p>
            If you want more options, search{" "}
            <a href={FIND_AN_APPRENTICESHIP_URL} rel="noopener noreferrer">
              Find an apprenticeship
            </a>{" "}
            near SK9.
          </p>
        ) : null}

        <section className="band" aria-labelledby="look-next-heading">
          <h3 id="look-next-heading">{quiz.result_copy.next_steps_heading}</h3>
          <p>
            Training providers and schemes are listed separately from employers. They can help you find
            apprenticeships, T-level placements or work experience.
          </p>
          <p>
            <Link href="/apprenticeships">See the full apprenticeships and work experience list</Link>
          </p>
        </section>

        <p>{quiz.result_copy.parents_note}</p>
        <p className="muted">{quiz.result_copy.disclaimer}</p>

        <div className="quiz-actions">
          <button className="button button-inline" type="button" onClick={retake}>
            Retake the quiz
          </button>
          <Link className="button button-inline button-secondary" href="/apprenticeships">
            Browse apprenticeships
          </Link>
        </div>
      </div>
    );
  }

  if (!question || !section) return null;

  const inputType = question.max_choices === 1 ? "radio" : "checkbox";

  return (
    <form
      className="quiz-panel"
      onSubmit={(event) => {
        event.preventDefault();
        goNext();
      }}
    >
      <p className="kicker">
        {section.title} · Question {index + 1} of {quiz.questions.length}
      </p>
      <div className="quiz-progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / quiz.questions.length) * 100}%` }} />
      </div>
      <fieldset>
        <legend>{question.text}</legend>
        {question.max_choices > 1 ? (
          <p className="field-hint" id={`${question.id}-hint`}>
            Pick up to {question.max_choices}.
          </p>
        ) : null}
        <ul className="quiz-options">
          {question.answers.map((answer) => {
            const checked = selected.includes(answer.id);
            const inputId = `${question.id}-${answer.id}`;
            return (
              <li key={answer.id}>
                <label htmlFor={inputId} className={checked ? "quiz-option is-selected" : "quiz-option"}>
                  <input
                    id={inputId}
                    type={inputType}
                    name={question.id}
                    value={answer.id}
                    checked={checked}
                    onChange={() => toggleAnswer(answer.id)}
                    aria-describedby={question.max_choices > 1 ? `${question.id}-hint` : undefined}
                  />
                  <span>{answer.text}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <p className="form-status" role="alert">
        {error}
      </p>
      <div className="quiz-actions">
        <button className="button button-inline button-secondary" type="button" onClick={goBack}>
          Back
        </button>
        <button className="button button-inline" type="submit">
          {index >= quiz.questions.length - 1 ? "See my matches" : "Next question"}
        </button>
      </div>
    </form>
  );
}
