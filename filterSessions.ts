
import type { TutorSession, Category } from './tutoring';

export function filterSessions(
  items: TutorSession[],
  searchText: string,
  selectedCategory: Category | 'All'
): TutorSession[] {
  const query = searchText.trim().toLowerCase();

  return items.filter((item) => {
    const matchesSearch =
      item.subject.toLowerCase().includes(query) ||
      item.tutor.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}
