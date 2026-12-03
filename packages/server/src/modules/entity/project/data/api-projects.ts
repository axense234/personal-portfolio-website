// Shared Types
import { ProjectCreateInput } from '@personal-portfolio-website/shared';
// Utils
import { connectProjectTech } from 'src/utils';

/**
 * API PROJECTS BATCH
 * ========================================================================================================
 * Batch includes: 6 api projects
 * All projects here are practice projects
 * ========================================================================================================
 */
export const apiProjectsCreateData: ProjectCreateInput[] = [
  {
    name: 'Countries API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A beginner friendly project about creating an API all about countries, such as their names, flags, population and other details.',
    long_desc:
      'A NODE EXPRESS MONGOOSE MONGODB API created in order to practice and further expand my knowledge of backend technologies.',
    overview_desc:
      'A NODE EXPRESS MONGOOSE MONGODB API created in order to practice and further expand my knowledge of backend technologies.',
    github_url: 'https://github.com/axense234/Countries-API-NEM',
    docs_url: 'https://countries-api-nem-ca.onrender.com/api/1.0.0/docs/',
    skills: {
      connect: connectProjectTech([
        'node',
        'js',
        'express',
        'mongodb',
        'mongoose',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785937864/Personal%20Website/projects/countriesapi_igkvxf.png',
      },
    },
  },
  {
    name: 'Products API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A beginner friendly project about creating an API all about products, such as their names and macros.',
    long_desc:
      'A node, express, mongodb with mongoose simple project that I created in order to test my skills and play around with the mongodb database using mongoose.',
    overview_desc:
      'A node, express, mongodb with mongoose simple project that I created in order to test my skills and play around with the mongodb database using mongoose.',
    github_url: 'https://github.com/axense234/Products-API-NEM',
    docs_url: 'https://products-api-nem-ca.onrender.com/api/1.0.0/docs/',
    skills: {
      connect: connectProjectTech([
        'node',
        'js',
        'express',
        'mongodb',
        'mongoose',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785940483/Personal%20Website/projects/productsapi_f0qn35.png',
      },
    },
  },
  {
    name: 'Notes NEM API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A beginner friendly project about creating an API all about notes and users.',
    long_desc:
      'A node express mongodb mongoose project that I built for practice purposes. The project is all about users and notes, with added security using jwt and bcryptjs.',
    overview_desc:
      'A node express mongodb mongoose project that I built for practice purposes. The project is all about users and notes, with added security using jwt and bcryptjs.',
    github_url: 'https://github.com/axense234/Notes-API-NEM.git',
    docs_url: 'https://products-api-nem-ca.onrender.com/api/1.0.0/docs/',
    skills: {
      connect: connectProjectTech([
        'node',
        'js',
        'express',
        'mongodb',
        'mongoose',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785940943/Personal%20Website/projects/notenemapi_rsdnec.png',
      },
    },
  },
  {
    name: 'Users NEP API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A node, express and postgres project with the goal of practicing my postgresql skills along with node and express.',
    long_desc:
      'A node, express and postgres project with the goal of practicing my postgresql skills along with node and express.',
    overview_desc:
      'A node, express and postgres project with the goal of practicing my postgresql skills along with node and express.',
    github_url: 'https://github.com/axense234/Users-PSQL-API.git',
    skills: {
      connect: connectProjectTech(['node', 'js', 'express', 'postgresql']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785941558/Personal%20Website/projects/userspsqlapi_trpfsv.png',
      },
    },
  },
  {
    name: 'Plants PSQL API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    long_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    overview_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    github_url: 'https://github.com/axense234/Plants-PSQL-API.git',
    skills: {
      connect: connectProjectTech([
        'node',
        'ts-backend',
        'express',
        'postgresql',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785942339/Personal%20Website/projects/plantspsqlapi_zbnlf4.png',
      },
    },
  },
  {
    name: 'Cars NETPP API',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    long_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    overview_desc:
      'A node express postgresql typescript project made for learning/practicing purposes.',
    github_url: 'https://github.com/axense234/Cars-NETPP-API.git',
    skills: {
      connect: connectProjectTech([
        'node',
        'ts-backend',
        'express',
        'postgresql',
        'prisma',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1785942535/Personal%20Website/projects/carsnetppapi_hzocgw.png',
      },
    },
  },
];
