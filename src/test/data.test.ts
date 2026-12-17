import { describe, expect, it } from 'vitest';
import { projects } from '../data/projects';
import { BLOG_URL, EMS_URL, PORTAL_URL } from '../lib/sites';

describe('project data sanity', () => {
  it('uses the real deployed site URLs without trailing slashes', () => {
    expect(PORTAL_URL).toBe('https://heiqiaoba-portal.a634086776.workers.dev');
    expect(BLOG_URL).toBe('https://heiqiaoba-personal-site.a634086776.workers.dev');
    expect(EMS_URL).toBe('https://heiqiaoba-ems.a634086776.workers.dev');
  });

  it('every displayed project has a real, absolute, reachable href', () => {
    expect(projects.length).toBeGreaterThan(0);
    for (const project of projects) {
      expect(project.href, `missing href for ${project.id}`).toBeTruthy();
      expect(project.href, `bad href for ${project.id}`).toMatch(/^https:\/\//);
      expect(project.href, `placeholder href for ${project.id}`).not.toBe('#');
      if (project.detailUrl) {
        expect(project.detailUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it('has unique project ids and at least one featured', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(projects.some((p) => p.featured)).toBe(true);
  });

  it('all bilingual fields are non-empty in both languages', () => {
    for (const project of projects) {
      for (const field of [project.name, project.tagline, project.description]) {
        expect(field.zh.trim()).not.toBe('');
        expect(field.en.trim()).not.toBe('');
      }
    }
  });
});
