import React, { useMemo, useState } from "react";
import { Check, Lock } from "lucide-react";
import { siteConfig, buildWhatsAppUrl, QuizQuestion } from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

type Answers = Partial<Record<QuizQuestion["id"], string>>;

function optionText(question: QuizQuestion | undefined, optionId: string | undefined) {
  return question?.options.find((o) => o.id === optionId)?.messageText ?? "";
}

/** Junta as respostas numa mensagem curta e natural para o WhatsApp. */
export function buildQuizMessage(questions: QuizQuestion[], answers: Answers): string {
  const byId = (id: QuizQuestion["id"]) => questions.find((q) => q.id === id);
  const tipo = optionText(byId("tipo"), answers.tipo);
  const regiao = optionText(byId("regiao"), answers.regiao);
  const prazo = optionText(byId("prazo"), answers.prazo);
  const fgts = optionText(byId("fgts"), answers.fgts);

  const lines = ["Olá, Vagner! Vi seu site."];
  if (tipo || regiao) {
    lines.push(`Procuro ${[tipo || "um imóvel", regiao].filter(Boolean).join(" ")}.`);
  }
  if (prazo || fgts) {
    const first = prazo || "Ainda não sei o prazo";
    lines.push(`${[first, fgts].filter(Boolean).join(" ")}.`);
  }
  lines.push("Pode me ajudar com uma simulação?");
  return lines.join(" ");
}

export const SearchQuiz: React.FC = () => {
  const { quiz } = siteConfig;
  const [answers, setAnswers] = useState<Answers>({});

  const answeredCount = quiz.questions.filter((q) => answers[q.id]).length;
  const complete = answeredCount === quiz.questions.length;
  const message = useMemo(() => buildQuizMessage(quiz.questions, answers), [answers, quiz.questions]);

  return (
    <section id="busca" className="scroll-mt-20 bg-[#F8FBFF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{quiz.kicker}</p>
        <h2 className="mt-3 max-w-2xl font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952] text-balance">
          {quiz.title}
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            {quiz.questions.map((q, index) => (
              <fieldset key={q.id}>
                <legend className="mb-3 text-base font-semibold text-[#0F2952]">
                  <span className="mr-2 text-[#9A7B3C]">{index + 1}.</span>
                  {q.question}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2952] ${
                          selected
                            ? "border-[#0F2952] bg-[#0F2952] text-white"
                            : "border-[#0F2952]/20 bg-white text-[#0F2952] hover:border-[#0F2952]/60"
                        }`}
                      >
                        {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-[#0F2952]/10 lg:sticky lg:top-24">
              <div className="flex items-center justify-between text-xs text-[#0F2952]/70">
                <span>Sua mensagem</span>
                <span aria-live="polite">
                  {answeredCount} de {quiz.questions.length} respondidas
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0F2952]/10">
                <div
                  className="h-full rounded-full bg-[#D4AF6A] transition-all"
                  style={{ width: `${(answeredCount / quiz.questions.length) * 100}%` }}
                />
              </div>

              <p className="mt-5 rounded-2xl bg-[#E7F6EC] p-4 text-sm leading-relaxed text-[#14352A]">
                {message}
              </p>

              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold text-white transition-colors ${
                  complete ? "bg-[#1E9E5A] hover:bg-[#19874D]" : "bg-[#1E9E5A]/80 hover:bg-[#1E9E5A]"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {quiz.sendLabel}
              </a>
              {!complete && (
                <p className="mt-2 text-center text-xs text-[#0F2952]/60">
                  Pode enviar assim mesmo. Quanto mais respostas, mais certeira a primeira conversa.
                </p>
              )}

              <p className="mt-5 flex gap-2 text-xs leading-relaxed text-[#0F2952]/65">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {quiz.privacyNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
