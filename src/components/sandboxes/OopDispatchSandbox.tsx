import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type ConcreteClass = 'Circle' | 'Rectangle' | 'Triangle';
type MethodName = 'area' | 'describe' | 'name';

interface ClassMeta {
  name: ConcreteClass;
  vtableAddr: string;
  fields: string;
  slots: Record<MethodName, { target: string; isOverride: boolean; output: string; dispatch: 'Dynamic (VTable)' | 'Static (Base)' }>;
}

const CLASSES: Record<ConcreteClass, ClassMeta> = {
  Circle: {
    name: 'Circle',
    vtableAddr: '0x0040A100',
    fields: 'radius = 5.0',
    slots: {
      area: {
        target: 'Circle::area() [Slot 0]',
        isOverride: true,
        output: '78.54 sq units',
        dispatch: 'Dynamic (VTable)',
      },
      describe: {
        target: 'Circle::describe() [Slot 1]',
        isOverride: true,
        output: '"Circle(r=5.0)"',
        dispatch: 'Dynamic (VTable)',
      },
      name: {
        target: 'Shape::name() [Non-Virtual]',
        isOverride: false,
        output: '"Base Shape Reference"',
        dispatch: 'Static (Base)',
      },
    },
  },
  Rectangle: {
    name: 'Rectangle',
    vtableAddr: '0x0040A240',
    fields: 'width = 6.0, height = 4.0',
    slots: {
      area: {
        target: 'Rectangle::area() [Slot 0]',
        isOverride: true,
        output: '24.00 sq units',
        dispatch: 'Dynamic (VTable)',
      },
      describe: {
        target: 'Shape::describe() [Inherited Slot 1]',
        isOverride: false,
        output: '"Generic 2D Shape"',
        dispatch: 'Dynamic (VTable)',
      },
      name: {
        target: 'Shape::name() [Non-Virtual]',
        isOverride: false,
        output: '"Base Shape Reference"',
        dispatch: 'Static (Base)',
      },
    },
  },
  Triangle: {
    name: 'Triangle',
    vtableAddr: '0x0040A380',
    fields: 'base = 8.0, height = 3.0',
    slots: {
      area: {
        target: 'Triangle::area() [Slot 0]',
        isOverride: true,
        output: '12.00 sq units',
        dispatch: 'Dynamic (VTable)',
      },
      describe: {
        target: 'Triangle::describe() [Slot 1]',
        isOverride: true,
        output: '"Triangle(b=8.0, h=3.0)"',
        dispatch: 'Dynamic (VTable)',
      },
      name: {
        target: 'Shape::name() [Non-Virtual]',
        isOverride: false,
        output: '"Base Shape Reference"',
        dispatch: 'Static (Base)',
      },
    },
  },
};

export function OopDispatchSandbox() {
  const [runtimeClass, setRuntimeClass] = useState<ConcreteClass>('Circle');
  const [method, setMethod] = useState<MethodName>('area');

  const meta = CLASSES[runtimeClass];
  const resolved = meta.slots[method];
  const isDynamic = resolved.dispatch === 'Dynamic (VTable)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Object Memory Layout & VTable Dispatch Trace
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Shape* ptr = new {runtimeClass}();  // Static type: Shape*, Dynamic type: {runtimeClass}
            </p>
          </div>
          <span
            className={`text-xs font-mono font-semibold ${
              isDynamic ? 'text-blue-700 dark:text-blue-400' : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {resolved.dispatch}
          </span>
        </div>

        {/* 3-Column Pointer Chain */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {/* 1. Heap Instance */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                1. Heap Instance (*ptr)
              </div>
              <div className="mt-2 font-mono text-xs space-y-2">
                <div
                  className={`p-2 rounded border ${
                    isDynamic
                      ? 'bg-blue-50 border-blue-300 text-blue-900 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-200'
                      : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400'
                  }`}
                >
                  __vptr -&gt; {meta.vtableAddr}
                </div>
                <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                  {meta.fields}
                </div>
              </div>
            </div>
            <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              Every polymorphic object stores 1 hidden vptr (8 bytes on 64-bit).
            </div>
          </div>

          {/* 2. Per-Class VTable */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                2. {runtimeClass} VTable ({meta.vtableAddr})
              </div>
              <div className="mt-2 font-mono text-xs space-y-2">
                <div
                  className={`p-2 rounded border ${
                    method === 'area'
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  [0] {meta.slots.area.target.replace(' [Slot 0]', '')}
                </div>
                <div
                  className={`p-2 rounded border ${
                    method === 'describe'
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  [1] {meta.slots.describe.target.replace(' [Slot 1]', '').replace(' [Inherited Slot 1]', '')}
                </div>
              </div>
            </div>
            <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              {isDynamic
                ? 'CPU dereferences ptr->__vptr[slot] at runtime.'
                : 'Bypassed! Non-virtual method binds directly at compile time.'}
            </div>
          </div>

          {/* 3. Executed Method & Output */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                3. Dispatched Target & Return
              </div>
              <div className="mt-2 font-mono text-xs space-y-2">
                <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-semibold">
                  {resolved.target}
                </div>
                <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                  Returns: {resolved.output}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
              <span>
                {isDynamic ? '2 pointer loads (O(1))' : '0 indirections (direct jump)'}
              </span>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto">
          <code>
            {`# Equivalent Python MRO lookup for ${runtimeClass}.${method}()`}
            {'\n'}
            {`>>> ${runtimeClass}.__mro__`}
            {'\n'}
            {`(<class '${runtimeClass}'>, <class 'Shape'>, <class 'object'>)`}
            {'\n'}
            {`>>> ptr.${method}()  # -> ${resolved.output}`}
          </code>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            1. Runtime Concrete Subclass
          </p>
          <div className="grid grid-cols-1 gap-2">
            {(['Circle', 'Rectangle', 'Triangle'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setRuntimeClass(cls)}
                className={`px-3.5 py-2 text-xs font-mono font-medium rounded-lg border text-left transition-colors ${
                  runtimeClass === cls
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                }`}
              >
                new {cls}()
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            2. Invoked Method on Base Pointer (Shape* ptr)
          </p>
          <div className="grid grid-cols-1 gap-2">
            {(
              [
                ['area', 'ptr->area()  (virtual, overridden)'],
                ['describe', 'ptr->describe()  (virtual, partial override)'],
                ['name', 'ptr->name()  (non-virtual, static bind)'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`px-3.5 py-2 text-xs font-mono rounded-lg border text-left transition-colors ${
                  method === m
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-blue-600 dark:border-blue-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
