import type { ProjectCategory, ProjectItem, RoomDefinition } from '../data/portfolio';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(category));
}

export interface RoomProgressState {
  activeRoomIndex: number;
  activeRoom: RoomDefinition;
  progressRatio: number;
}

/**
 * Resolves the active room and normalized ruler position (0..1)
 * from each section's top offset relative to the viewport trigger line.
 */
export function computeRoomProgress(
  rooms: RoomDefinition[],
  sectionTops: number[],
  triggerY: number
): RoomProgressState {
  if (rooms.length === 0) {
    throw new Error('rooms must contain at least one entry');
  }

  let activeIndex = 0;
  for (let i = 0; i < Math.min(rooms.length, sectionTops.length); i++) {
    if (sectionTops[i] <= triggerY) {
      activeIndex = i;
    }
  }

  const maxIndex = Math.max(1, rooms.length - 1);
  return {
    activeRoomIndex: activeIndex,
    activeRoom: rooms[activeIndex],
    progressRatio: activeIndex / maxIndex
  };
}

export function formatProjectCountLabel(count: number): string {
  return count === 1 ? '1 selected build' : `${count} selected builds`;
}
