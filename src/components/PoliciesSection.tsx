import { ArrowRight, FileText, RefreshCw, ShieldCheck } from 'lucide-react';
import type { PolicyTab } from './PolicyModal';

const policies = [
  { tab: 'terms', title: 'Terms & Conditions', summary: 'Order scope, PDF-only delivery and customer responsibilities.', Icon: FileText },
  { tab: 'privacy', title: 'Privacy Policy', summary: 'How your CV details are used, stored and deleted.', Icon: ShieldCheck },
  { tab: 'refund', title: 'Payment, Refund & Revisions', summary: 'Preview, payment, the 36-hour correction window and cancellations.', Icon: RefreshCw },
] as const;

export function PoliciesSection({ onOpenPolicy }: { onOpenPolicy: (tab: PolicyTab) => void }) {
  return (
    <section id="policies" className="scroll-mt-20 border-b border-slate-200 bg-white px-4 py-10 text-left sm:py-14">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="mb-2 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">Terms &amp; Policies</h2>
        <p className="mb-6 text-sm text-slate-600 sm:text-base">Read any policy full screen in English or हिन्दी.</p>
        <div className="grid gap-3 md:grid-cols-3">
          {policies.map(({ tab, title, summary, Icon }) => (
            <button key={tab} type="button" aria-haspopup="dialog" onClick={() => onOpenPolicy(tab)}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600 sm:p-5">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-blue-600" />
              <span className="grow">
                <span className="block font-bold text-slate-900">{title}</span>
                <span className="mt-1 block text-sm text-slate-600">{summary}</span>
              </span>
              <ArrowRight aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-blue-600" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
