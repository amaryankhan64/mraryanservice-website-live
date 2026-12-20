import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PRIVACY_POLICY, TERMS_CONDITIONS, REFUND_POLICY, HINDI_POLICIES } from '../data/policies';
import { WHATSAPP_SUPPORT_PHONE } from '../data/templates';

export type PolicyTab = 'privacy' | 'refund' | 'terms';

const policies = {
  terms: TERMS_CONDITIONS,
  privacy: PRIVACY_POLICY,
  refund: REFUND_POLICY,
} as const;
const tabs = ['terms', 'privacy', 'refund'] as const;

interface Props {
  isOpen: boolean;
  activeTab: PolicyTab;
  onTabChange: (tab: PolicyTab) => void;
  onClose: () => void;
}

export function PolicyModal({ isOpen, activeTab, onTabChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const selectedPolicies = language === 'hi' ? HINDI_POLICIES : policies;
  const policy = selectedPolicies[activeTab];

  useEffect(() => {
    const element = dialog.current;
    if (!isOpen || !element) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => { if (body.current) body.current.scrollTop = 0; }, [activeTab, isOpen, language]);

  return (
    <dialog ref={dialog} lang={language} aria-labelledby="policy-modal-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-white p-0 text-slate-900">
      <div className="flex h-full flex-col">
        <header className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
          <div className="mx-auto flex max-w-4xl items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700">MR ARYAN SERVICE</p>
              <h2 id="policy-modal-title" className="mt-1 text-xl font-bold sm:text-3xl">{policy.title}</h2>
            </div>
            <button type="button" aria-label={language === "hi" ? "नीति बंद करें" : "Close policy"} autoFocus onClick={onClose}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-2 text-sm font-semibold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600">
              <X aria-hidden="true" className="size-4" /> {language === "hi" ? "बंद करें" : "Close"}
            </button>
          </div>
          <div className="mx-auto mt-2 flex max-w-4xl gap-1" role="group" aria-label="Language / भाषा">
            {(['en', 'hi'] as const).map(item => (
              <button key={item} type="button" lang={item} aria-pressed={language === item}
                onClick={() => setLanguage(item)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-blue-600 ${language === item ? 'border-blue-700 bg-blue-50 text-blue-800' : 'border-slate-200 text-slate-700'}`}>
                {item === 'en' ? 'English' : 'हिन्दी'}
              </button>
            ))}
          </div>
          <nav aria-label={language === "hi" ? "नीतियाँ" : "Policies"} className="mx-auto mt-3 flex max-w-4xl flex-wrap gap-1.5 sm:gap-2">
            {tabs.map(tab => (
              <button key={tab} type="button" aria-pressed={activeTab === tab} onClick={() => onTabChange(tab)}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-blue-600 sm:px-3 sm:text-sm ${activeTab === tab ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>
                {selectedPolicies[tab].title}
              </button>
            ))}
          </nav>
        </header>
        <div ref={body} tabIndex={0} role="region" aria-label={language === "hi" ? "नीति का पाठ" : "Policy text"} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-8 sm:py-8">
          <article className="mx-auto max-w-4xl">
            <p className="text-sm text-slate-500">{language === "hi" ? "आख़िरी अपडेट:" : "Last updated:"} {policy.lastUpdated}</p>
            <p className="mt-2 text-base leading-relaxed text-slate-700">{policy.summary}</p>
            {policy.sections.map(section => (
              <section key={section.heading} className="mt-6 border-t border-slate-200 pt-4">
                <h3 className="text-lg font-bold">{section.heading}</h3>
                {section.content.map(paragraph => <p key={paragraph} className="mt-2 text-base leading-relaxed text-slate-700">{paragraph}</p>)}
              </section>
            ))}
            <a className="mt-7 inline-block font-semibold text-blue-700 underline" href={`https://wa.me/${WHATSAPP_SUPPORT_PHONE}`}
              target="_blank" rel="noopener noreferrer">{language === "hi" ? "सवाल हैं? WhatsApp पर हमसे संपर्क करें" : "Questions? Contact us on WhatsApp"}</a>
          </article>
        </div>
      </div>
    </dialog>
  );
}
