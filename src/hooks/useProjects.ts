import { useQuery } from '@tanstack/react-query';
import { getProjects, getProjectBySlug, getFeaturedProjects, getBeforeAfterItems, getHeroSlides } from '../services/projectService';
import { ProjectCategory } from '../types/project';

export function useProjects(category: ProjectCategory = 'Tümü') {
  return useQuery({
    queryKey: ['projects', category],
    queryFn: () => getProjects(category),
  });
}

export function useFeaturedProjects() {
  return useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: () => getFeaturedProjects(),
  });
}

export function useProjectBySlug(slug: string) {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: () => getProjectBySlug(slug),
    enabled: Boolean(slug),
  });
}

export function useBeforeAfterItems() {
  return useQuery({
    queryKey: ['before_after'],
    queryFn: () => getBeforeAfterItems(),
  });
}

export function useHeroSlides() {
  return useQuery({
    queryKey: ['hero_slides'],
    queryFn: () => getHeroSlides(),
  });
}
