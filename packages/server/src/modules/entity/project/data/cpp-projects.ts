// Shared Types
import { ProjectCreateInput } from '@personal-portfolio-website/shared';
// Utils
import { connectProjectTech } from 'src/utils';

/**
 * CPP PROJECTS BATCH
 * ========================================================================================================
 * Batch includes: 6 cpp projects
 * All projects here are practice projects, mainly some cpp code from some highschool competitions
 * ========================================================================================================
 */
export const cppProjectsCreateData: ProjectCreateInput[] = [
  {
    name: 'Ciocolata',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.2: Ciocolata',
    long_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.2: Ciocolata',
    overview_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.2: Ciocolata',
    github_url: 'https://github.com/axense234/Ciocolata',
    skills: {
      connect: connectProjectTech(['c++']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
  {
    name: 'Superb',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.1: Superb',
    long_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.1: Superb',
    overview_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 6-a Problema Nr.1: Superb',
    github_url: 'https://github.com/axense234/Superb',
    skills: {
      connect: connectProjectTech(['c++']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
  {
    name: 'Planta',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.2: Planta',
    long_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.2: Planta',
    overview_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.2: Planta',
    github_url: 'https://github.com/axense234/Planta',
    skills: {
      connect: connectProjectTech(['c++']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
  {
    name: 'Semanat',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.1: Semanat',
    long_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.1: Semanat',
    overview_desc:
      'Concursul judetean de informatica "Dan Barbilian",Curtea de Arges - ianuarie 2023 Clasa a 5-a Problema Nr.1: Semanat',
    github_url: 'https://github.com/axense234/Semanat',
    skills: {
      connect: connectProjectTech(['c++']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
];
