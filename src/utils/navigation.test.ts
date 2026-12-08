import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, RECRUITER_TRACKS, ROOMS } from '../data/portfolio';
import {
  computeRoomProgress,
  filterProjects,
  formatProjectCountLabel
} from './navigation';

test('filterProjects returns all projects when category is all', () => {
  const all = filterProjects(PROJECTS, 'all');
  assert.equal(all.length, PROJECTS.length);
  assert.ok(all.some((p) => p.id === 'zerodeposit'));
});

test('filterProjects filters by data, fullstack, and ai accurately', () => {
  const dataProjects = filterProjects(PROJECTS, 'data');
  assert.deepEqual(
    dataProjects.map((p) => p.id),
    ['uber-pipeline', 'civic-ai']
  );

  const fullstackProjects = filterProjects(PROJECTS, 'fullstack');
  assert.deepEqual(
    fullstackProjects.map((p) => p.id),
    ['zerodeposit', 'promptive-sentry', 'civic-ai']
  );

  const aiProjects = filterProjects(PROJECTS, 'ai');
  assert.deepEqual(
    aiProjects.map((p) => p.id),
    ['zerodeposit', 'promptive-sentry', 'agri-ai']
  );
});

test('recruiter tracks map only valid project IDs', () => {
  const projectIds = new Set(PROJECTS.map((p) => p.id));
  for (const track of RECRUITER_TRACKS) {
    assert.ok(track.highlights.length >= 3);
    for (const pid of track.featuredProjectIds) {
      assert.ok(projectIds.has(pid), `Unknown project id ${pid} in track ${track.id}`);
    }
  }
});

test('computeRoomProgress identifies active room and normalized ruler ratio', () => {
  const tops = [0, 800, 2600, 3800, 4800, 5600, 6400, 7200];
  const atStart = computeRoomProgress(ROOMS, tops, 180);
  assert.equal(atStart.activeRoom.id, 'hall');
  assert.equal(atStart.progressRatio, 0);

  const atEngineering = computeRoomProgress(ROOMS, tops, 2700);
  assert.equal(atEngineering.activeRoom.id, 'engineering');
  assert.equal(atEngineering.activeRoomIndex, 2);
  assert.ok(atEngineering.progressRatio > 0.2 && atEngineering.progressRatio < 0.4);

  const atEnd = computeRoomProgress(ROOMS, tops, 7500);
  assert.equal(atEnd.activeRoom.id, 'contact');
  assert.equal(atEnd.progressRatio, 1);
});

test('formatProjectCountLabel handles singular and plural cleanly', () => {
  assert.equal(formatProjectCountLabel(1), '1 selected build');
  assert.equal(formatProjectCountLabel(5), '5 selected builds');
});
