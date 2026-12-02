import { describe, it, expect } from 'vitest';
import { useTasks } from '@/composables/tasks.composable';
import type { EmailTask, SmsTask, CustomTask } from '@/models/tasks.model';

const { createTask, createSubtask, deleteSubtask, hasEndSubtask, getTaskAuthorizedSubtasks } =
  useTasks();

describe('createTask', () => {
  it('gives each task a unique id and its type as default name', () => {
    const a = createTask('start');
    const b = createTask('start');

    expect(a.id).not.toBe(b.id);
    expect(a).toMatchObject({ type: 'start', name: 'start', subTasks: [] });
  });

  it('adds the channel fields for email, sms and custom tasks', () => {
    expect(createTask('email') as EmailTask).toMatchObject({
      diffusionListId: '',
      subject: '',
      body: '',
    });
    expect(createTask('sms') as SmsTask).toMatchObject({ diffusionListId: '', message: '' });
    expect(createTask('custom') as CustomTask).toMatchObject({
      diffusionListId: '',
      customTasks: [],
    });
  });
});

describe('createSubtask and deleteSubtask', () => {
  it('appends subtasks, and an end task replaces every other branch', () => {
    const start = createTask('start');
    createSubtask({ task: start, type: 'sms' });
    createSubtask({ task: start, type: 'email' });
    expect(start.subTasks.map((t) => t.type)).toEqual(['sms', 'email']);

    createSubtask({ task: start, type: 'end' });
    expect(start.subTasks.map((t) => t.type)).toEqual(['end']);
    expect(hasEndSubtask(start)).toBe(true);
  });

  it('removes only the given subtask', () => {
    const start = createTask('start');
    createSubtask({ task: start, type: 'sms' });
    createSubtask({ task: start, type: 'email' });
    const [sms] = start.subTasks;

    deleteSubtask({ parent: start, task: sms! });

    expect(start.subTasks.map((t) => t.type)).toEqual(['email']);
  });
});

describe('getTaskAuthorizedSubtasks', () => {
  it('lets a scenario start only with a channel task', () => {
    expect(getTaskAuthorizedSubtasks(createTask('start'))).toEqual(['sms', 'email', 'custom']);
  });

  it('allows branches and an end after a channel task', () => {
    expect(getTaskAuthorizedSubtasks(createTask('email'))).toEqual([
      'sms',
      'email',
      'custom',
      'onSuccess',
      'onFailure',
      'end',
    ]);
  });

  it('allows nothing after an end task', () => {
    const email = createTask('email');
    createSubtask({ task: email, type: 'end' });

    expect(getTaskAuthorizedSubtasks(email)).toEqual([]);
    expect(getTaskAuthorizedSubtasks(createTask('end'))).toEqual([]);
  });
});
