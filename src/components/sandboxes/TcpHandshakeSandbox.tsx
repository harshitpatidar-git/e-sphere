import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, ShieldAlert } from 'lucide-react';

interface TcpFrame {
  step: number;
  direction: 'C->S' | 'S->C' | 'NONE';
  flags: string;
  seq: number | null;
  ack: number | null;
  dropped?: boolean;
  clientState: string;
  serverState: string;
  explanation: string;
}

export function TcpHandshakeSandbox() {
  const [clientIsn, setClientIsn] = useState<number>(1000);
  const [serverIsn, setServerIsn] = useState<number>(5000);
  const [simulateLoss, setSimulateLoss] = useState<boolean>(false);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const frames: TcpFrame[] = [
    {
      step: 0,
      direction: 'NONE',
      flags: 'IDLE',
      seq: null,
      ack: null,
      clientState: 'CLOSED',
      serverState: 'LISTEN',
      explanation: 'Server socket bound and listening on port 443. Client prepares active open.',
    },
    {
      step: 1,
      direction: 'C->S',
      flags: 'SYN',
      seq: clientIsn,
      ack: null,
      clientState: 'SYN_SENT',
      serverState: 'LISTEN',
      explanation: `Client sends SYN with Initial Sequence Number (ISN) = ${clientIsn}. SYN consumes 1 virtual sequence number.`,
    },
    ...(simulateLoss
      ? [
          {
            step: 2,
            direction: 'S->C' as const,
            flags: 'SYN + ACK (LOST)',
            seq: serverIsn,
            ack: clientIsn + 1,
            dropped: true,
            clientState: 'SYN_SENT',
            serverState: 'SYN_RCVD',
            explanation: `Simulated packet drop! Server sent SYN-ACK (seq=${serverIsn}, ack=${clientIsn + 1}), but it was lost in transit. RTO timer expires and server retransmits.`,
          },
        ]
      : []),
    {
      step: simulateLoss ? 3 : 2,
      direction: 'S->C',
      flags: 'SYN + ACK',
      seq: serverIsn,
      ack: clientIsn + 1,
      clientState: 'SYN_SENT',
      serverState: 'SYN_RCVD',
      explanation: `Server allocates TCB, acknowledges client SYN with ack = ${clientIsn + 1}, and advertises its own ISN = ${serverIsn}.`,
    },
    {
      step: simulateLoss ? 4 : 3,
      direction: 'C->S',
      flags: 'ACK',
      seq: clientIsn + 1,
      ack: serverIsn + 1,
      clientState: 'ESTABLISHED',
      serverState: 'ESTABLISHED',
      explanation: `Client confirms server ISN with ack = ${serverIsn + 1}. Pure ACK consumes 0 sequence bytes. Full-duplex data flow is ESTABLISHED.`,
    },
    {
      step: simulateLoss ? 5 : 4,
      direction: 'C->S',
      flags: 'FIN + ACK',
      seq: clientIsn + 1,
      ack: serverIsn + 1,
      clientState: 'FIN_WAIT_1',
      serverState: 'CLOSE_WAIT',
      explanation: 'Active close initiated: Client sends FIN (consumes 1 sequence number) indicating no more outbound bytes.',
    },
    {
      step: simulateLoss ? 6 : 5,
      direction: 'S->C',
      flags: 'FIN + ACK',
      seq: serverIsn + 1,
      ack: clientIsn + 2,
      clientState: 'TIME_WAIT (2×MSL)',
      serverState: 'LAST_ACK',
      explanation: `Server ACKs client FIN (${clientIsn + 2}) and sends its own FIN. Client enters TIME_WAIT for 2×MSL to drain delayed duplicates.`,
    },
    {
      step: simulateLoss ? 7 : 6,
      direction: 'C->S',
      flags: 'ACK',
      seq: clientIsn + 2,
      ack: serverIsn + 2,
      clientState: 'CLOSED',
      serverState: 'CLOSED',
      explanation: `Final ACK (${serverIsn + 2}) completes graceful 4-way teardown. Both endpoints release connection state.`,
    },
  ];

  const safeIdx = Math.min(stepIdx, frames.length - 1);
  const current = frames[safeIdx];
  const history = frames.slice(1, safeIdx + 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Client Endpoint (10.0.1.14:51240)</div>
            <div className="mt-1 text-sm font-mono font-semibold text-blue-700 dark:text-blue-400">
              STATE: {current.clientState}
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Server Endpoint (93.184.216.34:443)</div>
            <div className="mt-1 text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              STATE: {current.serverState}
            </div>
          </div>
        </div>

        {/* Packet Ladder */}
        <div className="space-y-2.5 min-h-[220px]">
          {history.length === 0 ? (
            <div className="h-44 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg">
              Click "Send Next Segment" to initiate the SYN packet from Client to Server.
            </div>
          ) : (
            history.map((f, idx) => {
              const isLatest = idx === history.length - 1;
              return (
                <div
                  key={`${f.step}-${idx}`}
                  className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border text-xs font-mono transition-colors ${
                    f.dropped
                      ? 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300'
                      : isLatest
                        ? 'bg-blue-50 border-blue-200 text-blue-950 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-100'
                        : 'bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800/50 dark:border-slate-800 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 shrink-0">
                    {f.direction === 'C->S' ? (
                      <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <ArrowLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                    <span className="font-semibold">{f.flags}</span>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    {f.seq !== null && <span>SEQ={f.seq}</span>}
                    {f.ack !== null && <span>ACK={f.ack}</span>}
                    {f.dropped && (
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <ShieldAlert className="w-3.5 h-3.5" /> DROPPED
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-slate-100">Transition Note:</strong> {current.explanation}
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Sequence Number Controls
          </p>
          <div className="space-y-2">
            <label className="block text-xs text-slate-600 dark:text-slate-300">
              Client ISN (Initial Sequence Number)
              <input
                type="number"
                value={clientIsn}
                onChange={(e) => setClientIsn(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums text-xs"
              />
            </label>
            <label className="block text-xs text-slate-600 dark:text-slate-300">
              Server ISN (Initial Sequence Number)
              <input
                type="number"
                value={serverIsn}
                onChange={(e) => setServerIsn(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono tabular-nums text-xs"
              />
            </label>
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
          <div>
            <div className="text-xs font-medium text-slate-900 dark:text-slate-100">Simulate SYN-ACK Loss</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Triggers RTO retransmission</div>
          </div>
          <input
            type="checkbox"
            checked={simulateLoss}
            onChange={(e) => {
              setSimulateLoss(e.target.checked);
              setStepIdx(0);
            }}
            className="w-4 h-4 accent-blue-600"
          />
        </label>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            <span>State Progress</span>
            <span>{safeIdx} / {frames.length - 1}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
            >
              Back
            </button>
            <button
              type="button"
              disabled={safeIdx >= frames.length - 1}
              onClick={() => setStepIdx((p) => Math.min(frames.length - 1, p + 1))}
              className="flex-1 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap"
            >
              Send Next Segment
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              aria-label="Reset handshake"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
