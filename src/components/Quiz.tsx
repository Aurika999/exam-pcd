import { useState, type CSSProperties } from "react";
import "./Quiz.css";
import type { OptionKey, QuizQuestion } from "../questions";

/** Renders `backtick` segments as inline code. */
function renderInline(text: string) {
  return text
    .split(/(`[^`]+`)/)
    .map((part, i) =>
      part.startsWith("`") && part.endsWith("`") ? (
        <code key={i} className="quiz-code">
          {part.slice(1, -1)}
        </code>
      ) : (
        part
      ),
    );
}

function correctKeysOf(q: QuizQuestion): OptionKey[] {
  return Array.isArray(q.correctKey) ? q.correctKey : [q.correctKey];
}

function sameKeys(a: OptionKey[], b: OptionKey[]) {
  return a.length === b.length && a.every((k) => b.includes(k));
}

/** "A", "A and B", "A, B and C" */
function joinKeys(keys: OptionKey[]) {
  const sorted = [...keys].sort();
  return sorted.length > 1
    ? `${sorted.slice(0, -1).join(", ")} and ${sorted[sorted.length - 1]}`
    : sorted[0];
}

interface QuizProps {
  questions: QuizQuestion[];
}

export default function Quiz({ questions }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Chosen option(s) per question, keyed by question id.
  const [answers, setAnswers] = useState<Record<number, OptionKey[]>>({});
  // Options ticked on a multi-answer question before submitting.
  const [pending, setPending] = useState<OptionKey[]>([]);
  // Question just answered (to play the confetti only once).
  const [lastAnsweredId, setLastAnsweredId] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const correctKeys = correctKeysOf(currentQuestion);
  const isMulti = correctKeys.length > 1;
  const selectedKeys = answers[currentQuestion.id] ?? null;
  const isAnswered = selectedKeys !== null;
  const isCorrect = isAnswered && sameKeys(selectedKeys, correctKeys);

  const answeredCount = questions.filter((q) => answers[q.id]).length;
  const score = questions.filter(
    (q) => answers[q.id] && sameKeys(answers[q.id], correctKeysOf(q)),
  ).length;
  const unansweredCount = questions.length - answeredCount;

  function submitAnswer(keys: OptionKey[]) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: keys }));
    setLastAnsweredId(currentQuestion.id);
    setPending([]);
  }

  function handleSelectOption(key: OptionKey) {
    if (isAnswered) return;
    if (!isMulti) {
      submitAnswer([key]);
      return;
    }
    setPending((prev) =>
      prev.includes(key)
        ? prev.filter((k) => k !== key)
        : prev.length < correctKeys.length
          ? [...prev, key]
          : prev,
    );
  }

  function goTo(index: number) {
    setCurrentIndex(index);
    setFinished(false);
    setLastAnsweredId(null);
    setPending([]);
  }

  function handleNext() {
    if (currentIndex + 1 < questions.length) {
      goTo(currentIndex + 1);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setAnswers({});
    goTo(0);
  }

  const progress = questions.length ? (answeredCount / questions.length) * 100 : 0;

  return (
    <div className="quiz-page">
      <div className="quiz-bg-shape quiz-bg-shape--1" />
      <div className="quiz-bg-shape quiz-bg-shape--2" />
      <div className="quiz-bg-shape quiz-bg-shape--3" />

      <div className="quiz-container">
        <header className="quiz-header">
          <div>
            <h1 className="quiz-title">
              Exam{" "}
              <span className="quiz-title-accent">
                Professional Cloud Developer
              </span>
            </h1>
          </div>
        </header>

        <nav className="quiz-nav" aria-label="Questions">
          {questions.map((q, i) => {
            const answered = Boolean(answers[q.id]);
            const current = !finished && i === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => goTo(i)}
                className={`quiz-nav-item${answered ? " is-answered" : ""}${current ? " is-current" : ""}`}
                aria-current={current ? "step" : undefined}
                title={answered ? `Question ${i + 1} (answered)` : `Question ${i + 1}`}
              >
                {i + 1}
              </button>
            );
          })}
        </nav>

        {!finished ? (
          <main className="quiz-card">
            <div className="quiz-meta">
              <span className="quiz-counter">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <div className="quiz-progress">
                <div
                  className="quiz-progress-fill"
                  style={{ width: `${Math.max(progress, 4)}%` }}
                />
              </div>
              <div className="quiz-score">
                <span className="quiz-score-icon">🏆</span>
                Score:{" "}
                <strong className="quiz-score-value">
                  {score} <span>/ {questions.length}</span>
                </strong>
              </div>
            </div>

            <p className="quiz-question">{renderInline(currentQuestion.question)}</p>

            {isMulti && (
              <p className="quiz-multi-hint">
                ☑ Select {correctKeys.length} options
                {!isAnswered && ` (${pending.length}/${correctKeys.length} selected)`}
              </p>
            )}

            <div className="quiz-options">
              {currentQuestion.options.map((opt) => {
                const isThisCorrect = correctKeys.includes(opt.key);
                const isThisSelected = Boolean(selectedKeys?.includes(opt.key));

                let stateClass = "";
                if (isAnswered) {
                  if (isThisCorrect) stateClass = " is-correct";
                  else if (isThisSelected) stateClass = " is-wrong";
                  else stateClass = " is-dimmed";
                } else if (pending.includes(opt.key)) {
                  stateClass = " is-pending";
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={isAnswered}
                    className={`quiz-option quiz-option--${opt.key.toLowerCase()}${stateClass}`}
                  >
                    <span className="quiz-option-key">{opt.key}.</span>
                    <span className="quiz-option-text">
                      {Array.isArray(opt.text) ? (
                        <ul className="quiz-option-bullets">
                          {opt.text.map((line, i) => (
                            <li key={i}>{renderInline(line)}</li>
                          ))}
                        </ul>
                      ) : (
                        renderInline(opt.text)
                      )}
                    </span>
                    {isAnswered && isThisCorrect && (
                      <span className="quiz-option-mark">✓</span>
                    )}
                    {!isAnswered && pending.includes(opt.key) && (
                      <span className="quiz-option-mark">☑</span>
                    )}
                    {isAnswered && isThisSelected && !isThisCorrect && (
                      <span className="quiz-option-mark">✕</span>
                    )}
                    {isAnswered && isThisCorrect && isCorrect && lastAnsweredId === currentQuestion.id && (
                      <span className="quiz-confetti" aria-hidden="true">
                        {Array.from({ length: 14 }, (_, i) => (
                          <i key={i} style={{ "--i": i } as CSSProperties} />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {!isAnswered && (
              <div className="quiz-skip-row">
                {isMulti && (
                  <button
                    type="button"
                    onClick={() => submitAnswer(pending)}
                    disabled={pending.length !== correctKeys.length}
                    className="quiz-btn quiz-btn--primary"
                  >
                    Submit answer
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="quiz-btn quiz-btn--ghost"
                >
                  {currentIndex + 1 < questions.length
                    ? "I don't know – skip to next question →"
                    : "I don't know – finish the quiz →"}
                </button>
              </div>
            )}

            {isAnswered && (
              <div
                className={`quiz-explanation ${isCorrect ? "is-correct" : "is-wrong"}`}
              >
                <div className="quiz-feedback-title">
                  {isCorrect
                    ? `Correct! The answer is ${isMulti ? "options" : "option"} ${joinKeys(correctKeys)}.`
                    : `You chose ${joinKeys(selectedKeys)}. The correct answer is ${isMulti ? "options" : "option"} ${joinKeys(correctKeys)}.`}
                </div>
                <p className="quiz-explanation-text">
                  {renderInline(currentQuestion.correctExplanation)}
                </p>

                <p className="quiz-subnote">Why the other options are wrong:</p>
                <ul className="quiz-wrong-list">
                  {currentQuestion.options
                    .filter((o) => !correctKeys.includes(o.key))
                    .map((o) => (
                      <li
                        key={o.key}
                        className={
                          selectedKeys.includes(o.key) ? "is-selected" : undefined
                        }
                      >
                        <strong>{o.key}.</strong> {renderInline(o.whyWrong)}
                        {selectedKeys.includes(o.key) && " (your answer)"}
                      </li>
                    ))}
                </ul>

                <button
                  type="button"
                  onClick={handleNext}
                  className="quiz-btn quiz-btn--primary"
                >
                  {currentIndex + 1 < questions.length
                    ? "Next question →"
                    : "Finish the quiz"}
                </button>
              </div>
            )}
          </main>
        ) : (
          <main className="quiz-card quiz-result">
            <div className="quiz-result-icon">🏆</div>
            <h2 className="quiz-card-title">Final result</h2>
            <p className="quiz-question">
              You answered{" "}
              <strong className="quiz-score-value">{score}</strong> out of{" "}
              <strong>{questions.length}</strong> questions correctly.
            </p>
            {unansweredCount > 0 && (
              <p className="quiz-subnote">
                Unanswered questions: <strong>{unansweredCount}</strong>
              </p>
            )}
            <button
              type="button"
              onClick={handleRestart}
              className="quiz-btn quiz-btn--orange"
            >
              Restart the quiz
            </button>
          </main>
        )}
      </div>
    </div>
  );
}
