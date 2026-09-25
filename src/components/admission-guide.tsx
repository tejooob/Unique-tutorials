"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { admissionGuide as copy, site, WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/data/site";

export function AdmissionGuide() {
  const [step, setStep] = useState(0);
  const [standard, setStandard] = useState("");
  const [board, setBoard] = useState("");
  const [goal, setGoal] = useState("");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(0);
  const science = standard === "XI" || standard === "XII";
  const boards = science ? copy.scienceBoardOptions : copy.boardOptions;
  const goals = science ? copy.scienceGoals : copy.schoolGoals.filter(item => standard === "X" || item !== "Board exam preparation");
  const message = `${WHATSAPP_MESSAGE}\n\n${copy.message.class}: ${copy.standard} ${standard}\n${copy.message.board}: ${board}\n${copy.message.goal}: ${goal}\n\n${copy.message.ending}`;
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    if (previousStep.current !== step) { heading.current?.focus(); previousStep.current = step; }
  }, [step]);
  function goTo(nextStep: number) { setError(""); setStep(nextStep); }
  function changeClass(value: string) {
    setStandard(value); setGoal(""); setError("");
    if ((value === "XI" || value === "XII") && board === "ICSE") setBoard("");
  }
  function advance(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0 && (!standard || !board)) { setError(copy.selectionError); return; }
    if (step === 1 && !goal) { setError(copy.goalError); return; }
    goTo(step + 1);
  }

  return <section className="enquiry-guide" aria-label={copy.title}>
    <ol className="guide-progress" aria-label={copy.progressLabel}>{copy.steps.map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined} data-complete={step > index}><span>{index + 1}</span>{label}</li>)}</ol>
    <div className="guide-body">
      <p className="guide-step-label">{copy.stepLabel} {step + 1} {copy.ofLabel} {copy.steps.length}</p>
      <h2 ref={heading} tabIndex={-1}>{step === 0 ? copy.title : step === 1 ? copy.goalTitle : copy.summaryTitle}</h2>
      <p className="guide-intro">{step === 0 ? copy.intro : step === 1 ? copy.goalNote : copy.summaryIntro}</p>
      {step < 2 ? <form onSubmit={advance} noValidate>
        {step === 0 ? <div className="guide-fields"><label htmlFor="student-class">{copy.classLabel}<select id="student-class" value={standard} onChange={event => changeClass(event.target.value)} aria-required="true" aria-describedby={error ? "guide-error" : undefined}><option value="">{copy.classPlaceholder}</option>{copy.classes.map(item => <option key={item} value={item}>{copy.standard} {item}</option>)}</select></label><label htmlFor="school-board">{copy.boardLabel}<select id="school-board" value={board} onChange={event => { setBoard(event.target.value); setError(""); }} aria-required="true" aria-describedby={error ? "guide-error" : undefined}><option value="">{copy.boardPlaceholder}</option>{boards.map(item => <option key={item}>{item}</option>)}</select></label></div> : <fieldset className="goal-options"><legend className="sr-only">{copy.goalTitle}</legend>{goals.map(item => <label key={item}><input type="radio" name="study-goal" value={item} checked={goal === item} onChange={() => { setGoal(item); setError(""); }} /><span>{item}</span></label>)}</fieldset>}
        {error && <p id="guide-error" role="alert" className="guide-error">{error}</p>}
        <div className="guide-actions">{step > 0 && <button className="guide-back" type="button" onClick={() => goTo(step - 1)}><ArrowLeft size={17} aria-hidden="true" />{copy.back}</button>}<button className="button button-navy" type="submit">{copy.next}<ArrowUpRight size={18} aria-hidden="true" /></button></div>
      </form> : <>
        <dl className="enquiry-summary">{[`${copy.standard} ${standard}`, board, goal].map((value, index) => <div key={copy.summaryLabels[index]}><dt>{copy.summaryLabels[index]}</dt><dd>{value}</dd></div>)}</dl>
        <details className="message-preview"><summary>{copy.messageLabel}</summary><p>{message}</p></details>
        <div className="guide-actions"><button className="guide-back" onClick={() => goTo(0)}><ArrowLeft size={17} aria-hidden="true" />{copy.edit}</button><a className="button button-red" href={link} target="_blank" rel="noopener noreferrer">{copy.send}<ArrowUpRight size={18} aria-hidden="true" /></a></div>
        <p className="guide-note">{copy.availabilityNote}</p>
      </>}
    </div>
    <div className="guide-contact"><span>{copy.alternative}</span><a href={`tel:+91${site.phones[0]}`}><Phone size={16} aria-hidden="true" />{site.phones[0]}</a></div>
  </section>;
}
