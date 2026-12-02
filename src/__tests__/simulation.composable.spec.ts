import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useSimulation } from '@/composables/simulation.composable';
import { useTasks } from '@/composables/tasks.composable';
import { useLogsStore } from '@/stores/logs.store';
import type { Task } from '@/models/tasks.model';

const { createTask, createSubtask } = useTasks();

// start -> email -> onSuccess -> end
//                -> onFailure -> sms
const buildFlow = () => {
  const start = createTask('start');
  createSubtask({ task: start, type: 'email' });
  const email = start.subTasks[0]!;
  createSubtask({ task: email, type: 'onSuccess' });
  createSubtask({ task: email, type: 'onFailure' });
  const [onSuccess, onFailure] = email.subTasks as [Task, Task];
  createSubtask({ task: onSuccess, type: 'end' });
  createSubtask({ task: onFailure, type: 'sms' });
  return {
    start,
    email,
    onSuccess,
    onFailure,
    end: onSuccess.subTasks[0]!,
    sms: onFailure.subTasks[0]!,
  };
};

const run = async (flow: Task) => {
  const logs = useLogsStore();
  const done = useSimulation().startSimulation(flow, logs);
  await vi.runAllTimersAsync();
  await done;
  return logs;
};

describe('startSimulation', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('follows the onSuccess branch when the email succeeds', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const flow = buildFlow();

    const logs = await run(flow.start);

    expect(logs.getStatus(flow.email.id)).toBe('success');
    expect(logs.getStatus(flow.end.id)).toBe('success');
    expect(logs.getStatus(flow.onFailure.id)).toBe('idle');
    expect(logs.getStatus(flow.sms.id)).toBe('idle');
    expect(logs.logs.at(-1)).toBe('✅ Fin de scénario');
  });

  it('follows the onFailure branch when the email fails', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);
    const flow = buildFlow();

    const logs = await run(flow.start);

    expect(logs.getStatus(flow.email.id)).toBe('failure');
    expect(logs.getStatus(flow.sms.id)).toBe('success');
    expect(logs.getStatus(flow.onSuccess.id)).toBe('idle');
    expect(logs.getStatus(flow.end.id)).toBe('idle');
  });

  it('clears the previous run before starting', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const flow = buildFlow();
    const logs = useLogsStore();
    logs.addLog('old run');

    await run(flow.start);

    expect(logs.logs).not.toContain('old run');
  });
});
