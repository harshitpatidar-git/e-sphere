import type { SandboxKey } from '../../types/esphere';
import { BigOSandbox } from './BigOSandbox';
import { SortingSandbox } from './SortingSandbox';
import { CpuSchedulingSandbox } from './CpuSchedulingSandbox';
import { NormalizationSandbox } from './NormalizationSandbox';
import { TcpHandshakeSandbox } from './TcpHandshakeSandbox';
import { OopDispatchSandbox } from './OopDispatchSandbox';

export interface SandboxCatalogItem {
  key: SandboxKey;
  title: string;
  subjectLabel: string;
  summary: string;
  linkedTopicId: string;
}

export const SANDBOX_CATALOG: SandboxCatalogItem[] = [
  {
    key: 'big-o',
    title: 'Big-O Growth Explorer',
    subjectLabel: 'DSA',
    summary: 'Compare O(1) through O(2ⁿ) operation growth dynamically as input size n increases.',
    linkedTopicId: 'dsa-asymptotic-big-o',
  },
  {
    key: 'sorting',
    title: 'Comparison Sort Stepper',
    subjectLabel: 'DSA',
    summary: 'Step forward and backward through Quick, Merge, Insertion, and Bubble Sort swaps.',
    linkedTopicId: 'dsa-comparison-sorting',
  },
  {
    key: 'cpu-scheduling',
    title: 'CPU Scheduling Gantt Simulator',
    subjectLabel: 'Operating Systems',
    summary: 'Simulate FCFS, SJF, Priority, and Round Robin with live turnaround and waiting metrics.',
    linkedTopicId: 'os-cpu-scheduling',
  },
  {
    key: 'normalization',
    title: 'Database Normalization Stepper',
    subjectLabel: 'DBMS & SQL',
    summary: 'Decompose raw tables from UNF through 1NF, 2NF, 3NF, and BCNF with live SQL DDL.',
    linkedTopicId: 'dbms-normalization',
  },
  {
    key: 'tcp-handshake',
    title: 'TCP 3-Way Handshake State Machine',
    subjectLabel: 'Computer Networks',
    summary: 'Trace SYN/ACK sequence numbers, packet drops, and 4-way FIN teardown transitions.',
    linkedTopicId: 'cn-tcp-handshake',
  },
  {
    key: 'oop-dispatch',
    title: 'OOP Dynamic Dispatch Explorer',
    subjectLabel: 'OOP & Python',
    summary: 'Inspect instance vptr, per-class vtables, static vs dynamic binding, and Python MRO.',
    linkedTopicId: 'oop-dynamic-dispatch',
  },
];

export function SandboxHost({ sandboxKey }: { sandboxKey: SandboxKey }) {
  switch (sandboxKey) {
    case 'big-o':
      return <BigOSandbox />;
    case 'sorting':
      return <SortingSandbox />;
    case 'cpu-scheduling':
      return <CpuSchedulingSandbox />;
    case 'normalization':
      return <NormalizationSandbox />;
    case 'tcp-handshake':
      return <TcpHandshakeSandbox />;
    case 'oop-dispatch':
      return <OopDispatchSandbox />;
  }
}
