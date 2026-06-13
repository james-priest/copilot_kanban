import { Board } from '@/types';

export const dummyBoard: Board = {
  id: 'board-1',
  columns: [
    {
      id: 'col-1',
      title: 'To Do',
      cardIds: ['card-1', 'card-2'],
    },
    {
      id: 'col-2',
      title: 'In Progress',
      cardIds: ['card-3', 'card-4'],
    },
    {
      id: 'col-3',
      title: 'Review',
      cardIds: ['card-5'],
    },
    {
      id: 'col-4',
      title: 'Testing',
      cardIds: ['card-6', 'card-7'],
    },
    {
      id: 'col-5',
      title: 'Done',
      cardIds: ['card-8', 'card-9'],
    },
  ],
};

export const dummyCards = {
  'card-1': {
    id: 'card-1',
    title: 'Design dashboard wireframes',
    details: 'Create low-fidelity wireframes for the main dashboard layout',
  },
  'card-2': {
    id: 'card-2',
    title: 'Define user personas',
    details: 'Research and document primary user segments',
  },
  'card-3': {
    id: 'card-3',
    title: 'Implement authentication',
    details: 'Set up login and session management',
  },
  'card-4': {
    id: 'card-4',
    title: 'Build API endpoints',
    details: 'Create REST endpoints for board operations',
  },
  'card-5': {
    id: 'card-5',
    title: 'Code review: Drag-drop feature',
    details: 'Review implementation and provide feedback',
  },
  'card-6': {
    id: 'card-6',
    title: 'Unit test coverage',
    details: 'Write tests to reach 80% code coverage',
  },
  'card-7': {
    id: 'card-7',
    title: 'Integration testing',
    details: 'Test full user workflows end-to-end',
  },
  'card-8': {
    id: 'card-8',
    title: 'Deploy to staging',
    details: 'Push changes to staging environment',
  },
  'card-9': {
    id: 'card-9',
    title: 'User acceptance testing',
    details: 'Validate with stakeholders',
  },
};
