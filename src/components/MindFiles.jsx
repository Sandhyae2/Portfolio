
import { useState } from "react";
import "./MindFiles.css";

const questions = [
  {
    title: "The Midnight Funeral",
    story:
      "A woman attends her mother's funeral. There, she meets a mysterious man she has never seen before. A few days later, she kills her sister.",
    acceptedAnswers: [
      "mysterious man",
      "meet him again",
      "see him again",
      "meet the man again",
    ],
    correctAnswer: "She wanted to meet the mysterious man again.",
    explanation:
      "She hoped the mysterious man would attend her sister's funeral too, giving her another chance to meet him.",
  },
  {
    title: "The Locked Room",
    story:
      "A man is found hanging from the ceiling in a locked room. There is no furniture in the room, only a puddle of water beneath him.",
    acceptedAnswers: [
      "ice",
      "block of ice",
      "stood on ice",
      "ice block",
    ],
    correctAnswer: "He stood on a block of ice.",
    explanation:
      "He stood on a block of ice to reach the ceiling. The ice melted, leaving only a puddle.",
  },
  {
    title: "The Footprints",
    story:
      "A body is discovered in the middle of a freshly snow-covered field. There are no footprints leading towards the body or away from it.",
    acceptedAnswers: [
      "aircraft",
      "plane",
      "dropped from the sky",
      "dropped from an aircraft",
    ],
    correctAnswer: "The person was dropped into the field from an aircraft.",
    explanation:
      "The person was dropped into the field from an aircraft, so there were no footprints in the snow.",
  },
  {
    title: "The Silent Alarm",
    story:
      "A jewelry store is robbed overnight. The alarm system is working perfectly, but the front door sensor was never activated. There is no sign of forced entry.",
    acceptedAnswers: [
      "already inside",
      "inside the store",
      "hid inside",
      "hidden inside",
    ],
    correctAnswer: "The thief was already hiding inside the store.",
    explanation:
      "The thief had hidden inside the store before closing time and waited until everyone had left.",
  },
  {
    title: "The Last Recording",
    story:
      "A man is found dead beside a cassette recorder. The police play the recording and immediately know it was not a suicide.",
    acceptedAnswers: [
      "rewound",
      "rewound the tape",
      "tape was rewound",
      "cassette was rewound",
    ],
    correctAnswer: "The cassette had been rewound.",
    explanation:
      "If the man had recorded his own suicide, he could not have rewound the cassette afterward.",
  },
];

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function MindFiles() {
  const [open, setOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(
    () => Math.floor(Math.random() * questions.length)
  );
  const [answer, setAnswer] = useState("");
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(false);

  const question = questions[questionIndex];

  function handleSubmit(event) {
    event.preventDefault();

    if (solved || !answer.trim()) return;

    const userAnswer = normalizeAnswer(answer);

    const isCorrect = question.acceptedAnswers.some((accepted) =>
      userAnswer.includes(normalizeAnswer(accepted))
    );

    if (isCorrect) {
      setSolved(true);
      setWrong(false);
      setCorrect(true);
    } else {
      const nextAttempt = attempts + 1;
      setAttempts(nextAttempt);
      setCorrect(false);

      if (nextAttempt >= 2) {
        setSolved(true);
        setWrong(false);
      } else {
        setWrong(true);
      }
    }
  }

  function playAgain() {
    let nextIndex;

    do {
      nextIndex = Math.floor(Math.random() * questions.length);
    } while (nextIndex === questionIndex);

    setQuestionIndex(nextIndex);
    setAnswer("");
    setSolved(false);
    setWrong(false);
    setAttempts(0);
    setCorrect(false);
  }

  function closeGame() {
    setOpen(false);
    setAnswer("");
    setSolved(false);
    setWrong(false);
    setAttempts(0);
    setCorrect(false);
  }

  return (
    <section className="mind-files-section">
      <div className="mind-files-wrap">
        {!open ? (
          <div className="mind-invitation">
            <p>Wanna play a game?</p>
            <button onClick={() => setOpen(true)}>
              THE MIND FILES
            </button>
          </div>
        ) : (
          <div className="mind-dialogue">
            <div className="mind-header">
              <h3>THE MIND FILES</h3>
              <button
                className="mind-close"
                onClick={closeGame}
                aria-label="Close game"
              >
                ×
              </button>
            </div>

            <h2>{question.title}</h2>

            <p className="mind-story">{question.story}</p>

            <form className="mind-answer-form" onSubmit={handleSubmit}>
              <input
                className="mind-answer-input"
                type="text"
                value={answer}
                onChange={(event) => {
                  setAnswer(event.target.value);
                  setWrong(false);
                }}
                placeholder="What's your answer?"
                disabled={solved}
                autoComplete="off"
              />

              <button
                className="mind-submit"
                type="submit"
                disabled={solved || !answer.trim()}
              >
                Submit answer
              </button>
            </form>

            {/* Wrong answer - Sad bat */}

            {wrong && !solved && (
              <div className="mind-wrong">
                <img
                  src="/images/sad_bat.png"
                  alt="Sad little bat"
                  className="mind-sad-bat"
                />
                <p>Not quite. Think again.</p>
              </div>
            )}

            {/* Solved - Correct answer or answer reveal */}

            {solved && (
              <div className="mind-reveal">

                {/* Correct answer - Psychopathic bat */}

                {correct && (
                  <div className="mind-correct-feedback">
                    <img
                      src="/images/red_bat.png"
                      alt="Red-eyed flying vampire bat"
                      className="mind-happy-bat"
                    />
                    <p>Hey Psychopath!</p>
                  </div>
                )}

                {/* Show answer after two incorrect attempts */}

                {attempts >= 2 && (
                  <p className="mind-correct-answer">
                    The answer was: {question.correctAnswer}
                  </p>
                )}

                <p className="mind-explanation">
                  {question.explanation}
                </p>

                <button
                  className="mind-again"
                  onClick={playAgain}
                >
                  Play another? <span>↗</span>
                </button>
              </div>
            )}

            <p className="mind-footnote">
              Just a collection of curious scenarios. No diagnosis, just
              for fun.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default MindFiles;
