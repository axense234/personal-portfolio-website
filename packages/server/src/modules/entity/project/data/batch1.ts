// Shared
import { ProjectCreateInput } from '@personal-portfolio-website/shared';
// More injectable data
import { featuredProjectsCreateData } from './featured-projects';
import { apiProjectsCreateData } from './api-projects';
import { cppProjectsCreateData } from './cpp-projects';
// Utils
import { connectProjectTech } from 'src/utils';

/**
 * BATCH 1
 * ========================================================================================================
 * Batch 1 of Projects created around 15.03.2026 - Sunday
 * Batch includes: a lot of projects i guess
 * All projects here are mostly highschool practice projects besides my personal portfolio website
 * Expect this file to be big
 * ========================================================================================================
 */

export const batch1: ProjectCreateInput[] = [
  ...featuredProjectsCreateData,
  ...apiProjectsCreateData,
  ...cppProjectsCreateData,
  {
    name: 'Personal Portfolio Website',
    topics: ['PRACTICE'],
    project_phase: 'DEVELOPMENT',
    short_desc: 'My personal portfolio website.',
    long_desc:
      'My personal portfolio website. Wanted a personal portfolio website so I created one on my own.',
    overview_desc:
      'Personal Portfolio Website - my personal portfolio website, duh.',
    github_url: 'https://github.com/axense234/personal-portfolio-website.git',
    website_url: 'https://comanescuandrei.com',
    skills: {
      connect: connectProjectTech([
        'next',
        'scss',
        'ts-frontend',
        'node',
        'express',
        'ts-backend',
        'postgresql',
        'prisma',
        'redis',
        'nest',
      ]),
    },
    images: {
      create: {
        screenshots: [
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1773598066/Personal%20Website/projects/ppw-code_vvhghl.png',
        ],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1773596841/Personal%20Website/projects/ppw-figma_faa1gv.png',
      },
    },
  },
  {
    name: 'Very Cool Notes',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A frontend project using MERN with Typescript and SASS for my Very Cool Notes website.',
    long_desc:
      'A frontend project using MERN with Typescript and SASS for my Very Cool Notes website. I wanted to play around with all those technologies together and give myself a challenge (that kinda backfired).',
    overview_desc:
      'A frontend project using MERN with Typescript and SASS for my Very Cool Notes website. I wanted to play around with all those technologies together and give myself a challenge (that kinda backfired).',
    github_url: 'https://github.com/axense234/Very-Cool-Notes.git',
    website_url: 'https://very-cool-notes-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['scss', 'ts-frontend', 'react', 'redux']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786114379/Screenshot_2026-08-07_175227_dzts0x.png',
      },
    },
  },
  {
    name: 'Trees Analysis',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A practice fullstack NextJS project about displaying tree data using ChartJS graphs.',
    long_desc:
      'A practice fullstack NextJS project about displaying tree data using ChartJS graphs.',
    overview_desc:
      'A practice fullstack NextJS project about displaying tree data using ChartJS graphs.',
    github_url: 'https://github.com/axense234/Trees-Analysis-NEXT-CHARTJS.git',
    website_url: 'https://trees-analysis-nextjs-chartjs-ca.netlify.app/',
    skills: {
      connect: connectProjectTech([
        'next',
        'react',
        'scss',
        'ts-frontend',
        'ts-backend',
        'redis',
        'redux',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786114899/Screenshot_2026-08-07_180110_bwqmqv.png',
      },
    },
  },
  {
    name: 'Savage Meals',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A basic project that focuses on the use of typescript with just HTML and CSS in order to build a recipes app that fetches recipes / ingredients from a database (TheMealDB for this project).',
    long_desc:
      'A basic project that focuses on the use of typescript with just HTML and CSS in order to build a recipes app that fetches recipes / ingredients from a database (TheMealDB for this project).',
    overview_desc:
      'A basic project that focuses on the use of typescript with just HTML and CSS in order to build a recipes app that fetches recipes / ingredients from a database (TheMealDB for this project).',
    github_url: 'https://github.com/axense234/Savage-Meal.git',
    website_url: 'https://savage-meal-ts-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'ts-frontend']),
    },
    images: {
      create: {
        screenshots: [
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115181/Screenshot_2026-08-07_180537_hqr4ad.png',
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115181/Screenshot_2026-08-07_180551_oktznv.png',
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115181/Screenshot_2026-08-07_180603_tez95y.png',
        ],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115181/Screenshot_2026-08-07_180527_f958w4.png',
      },
    },
  },
  {
    name: 'Blogfree MERN Redux',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'My second project using the MERN Stack, this time using React Redux for the first time.',
    long_desc:
      "My second project using the MERN Stack, this time using React Redux for the first time. The project revoles around the idea of creating / viewing blogs you made / others made. You can also view other author's account, favorite blogs/authors, and much more.",
    overview_desc:
      "My second project using the MERN Stack, this time using React Redux for the first time. The project revoles around the idea of creating / viewing blogs you made / others made. You can also view other author's account, favorite blogs/authors, and much more.",
    github_url: 'https://github.com/axense234/Blogfree-MERN-REDUX.git',
    website_url: 'https://blogfree-ca.netlify.app/',
    skills: {
      connect: connectProjectTech([
        'node',
        'react',
        'redux',
        'js',
        'express',
        'mongoose',
        'mongodb',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115647/Screenshot_2026-08-07_181027_dmwqgz.png',
      },
    },
  },
  {
    name: 'Analog Clock React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on dates / dynamically transforming elements based on dates.',
    long_desc:
      'A simple React Project that focuses on dates / dynamically transforming elements based on dates.',
    overview_desc:
      'A simple React Project that focuses on dates / dynamically transforming elements based on dates.',
    github_url: 'https://github.com/axense234/Analog-Clock-REACT.git',
    website_url: 'https://analog-clock-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786115950/Screenshot_2026-08-07_181853_tadqen.png',
      },
    },
  },
  {
    name: 'Birthday Reminder - MERN Stack Project',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'My very first MERN fullstack project. Learned a lot from working on this project since it is my first big project.',
    long_desc:
      'My very first MERN fullstack project. Learned a lot from working on this project since it is my first big project.',
    overview_desc:
      'My very first MERN fullstack project. Learned a lot from working on this project since it is my first big project.',
    github_url: 'https://github.com/axense234/Birthday-Reminder-MERN.git',
    website_url: 'https://birthday-reminder-mern-ca.netlify.app/',
    skills: {
      connect: connectProjectTech([
        'node',
        'express',
        'mongoose',
        'mongodb',
        'react',
        'js',
        'css',
      ]),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786116650/Screenshot_2026-08-07_182841_hdyrjq.png',
      },
    },
  },
  {
    name: 'Cocktails React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A React Project that focuses on React Router, folder structure, fetching in react, loading, form input.',
    long_desc:
      'A React Project that focuses on React Router, folder structure, fetching in react, loading, form input.',
    overview_desc:
      'A React Project that focuses on React Router, folder structure, fetching in react, loading, form input.',
    github_url: 'https://github.com/axense234/Cocktails-REACT.git',
    website_url: 'https://cocktails-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786116842/Screenshot_2026-08-07_183348_hpwvbc.png',
      },
    },
  },
  {
    name: 'Easter Countdown',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    github_url: 'https://github.com/axense234/Easter-Countdown.git',
    website_url: 'https://easter-countdown-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'js']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786117092/Screenshot_2026-08-07_183803_dw1ew8.png',
      },
    },
  },
  {
    name: 'Halloween Countdown',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    github_url: 'https://github.com/axense234/Halloween-Countdown.git',
    website_url: 'https://halloween-countdown-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'js']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786117186/Screenshot_2026-08-07_183933_blcxff.png',
      },
    },
  },
  {
    name: 'Christmas Countdown',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with dates / countdown functionality.',
    github_url: 'https://github.com/axense234/Christmas-Countdown.git',
    website_url: 'https://christmas-countdown-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'js']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786117297/Screenshot_2026-08-07_184115_cv69gj.png',
      },
    },
  },
  {
    name: 'Grocery Bud React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react with the useReducer hook, localStorage, popup modal.',
    long_desc:
      'A simple React Project that focuses on the basics of react with the useReducer hook, localStorage, popup modal.',
    overview_desc:
      'A simple React Project that focuses on the basics of react with the useReducer hook, localStorage, popup modal.',
    github_url: 'https://github.com/axense234/Grocery-Bud-REACT.git',
    website_url: 'https://grocery-bud-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'js', 'react']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786117448/Screenshot_2026-08-07_184338_rqshex.png',
      },
    },
  },
  {
    name: 'Lorem Ipsum Generator',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by displaying paragraphs based on user input.',
    long_desc:
      'A simple React Project that focuses on the basics of react by displaying paragraphs based on user input.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by displaying paragraphs based on user input.',
    github_url: 'https://github.com/axense234/Lorem-Ipsum-Generator-REACT.git',
    website_url: 'https://li-generator-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css', 'js', 'react']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786456784/Screenshot_2026-08-11_165929_gxb04j.png',
      },
    },
  },
  {
    name: 'CRUD Todo TS React IDB',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A beginner project that focuses on the use of React with Typescript (my first time using those techs together) in order to build a basic app that has the basic CRUD operations using IndexedDB.',
    long_desc:
      'A beginner project that focuses on the use of React with Typescript (my first time using those techs together) in order to build a basic app that has the basic CRUD operations using IndexedDB.',
    overview_desc:
      'A beginner project that focuses on the use of React with Typescript (my first time using those techs together) in order to build a basic app that has the basic CRUD operations using IndexedDB.',
    github_url: 'https://github.com/axense234/CRUD-TODO-TS-REACT-IDB.git',
    website_url: 'https://crud-todo-ts-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'ts-frontend']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457035/Screenshot_2026-08-11_170344_lzu0aq.png',
      },
    },
  },
  {
    name: 'Interactive Rating Component',
    topics: ['HIGHSCHOOL'],
    short_desc: 'A simple and short React challenge from frontendmentor.',
    long_desc: 'A simple and short React challenge from frontendmentor.',
    overview_desc: 'A simple and short React challenge from frontendmentor.',
    github_url: 'https://github.com/axense234/Interactive-Rating-Component.git',
    website_url: 'https://interactive-rating-comp-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457286/Screenshot_2026-08-11_170756_fxjmhp.png',
        ],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457286/Screenshot_2026-08-11_170753_nz9pp4.png',
      },
    },
  },
  {
    name: 'Tours React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by displaying some tours that are fetched using the js fetch api.',
    long_desc:
      'A simple React Project that focuses on the basics of react by displaying some tours that are fetched using the js fetch api.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by displaying some tours that are fetched using the js fetch api.',
    github_url: 'https://github.com/axense234/Tours-REACT.git',
    website_url: 'https://tours-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457605/Screenshot_2026-08-11_171317_cmfdmf.png',
      },
    },
  },
  {
    name: 'Tabs React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and their tabs dynamically.',
    long_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and their tabs dynamically.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and their tabs dynamically.',
    github_url: 'https://github.com/axense234/Tabs-REACT.git',
    website_url: 'https://tabs-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457745/Screenshot_2026-08-11_171535_zffuov.png',
      },
    },
  },
  {
    name: 'Stripe Menus React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      "A react project that focuses on creating modals/overlays, displaying certain components based on the windows's width.",
    long_desc:
      "A react project that focuses on creating modals/overlays, displaying certain components based on the windows's width.",
    overview_desc:
      "A react project that focuses on creating modals/overlays, displaying certain components based on the windows's width.",
    github_url: 'https://github.com/axense234/Stripe-Menus-REACT.git',
    website_url: 'https://stripe-menus-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786457887/Screenshot_2026-08-11_171800_ga5krx.png',
      },
    },
  },
  {
    name: 'Slider React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react, especially the useEffect hook by building a slider version of a previous project, Reviews React.',
    long_desc:
      'A simple React Project that focuses on the basics of react, especially the useEffect hook by building a slider version of a previous project, Reviews React.',
    overview_desc:
      'A simple React Project that focuses on the basics of react, especially the useEffect hook by building a slider version of a previous project, Reviews React.',
    github_url: 'https://github.com/axense234/Slider-REACT.git',
    website_url: 'https://slider-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458376/Screenshot_2026-08-11_172607_aybt8b.png',
      },
    },
  },
  {
    name: 'Navbar React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of creating a navbar along with a dropdown button and menu when the width of the screen is below 1100 pixels.',
    long_desc:
      'A simple React Project that focuses on the basics of creating a navbar along with a dropdown button and menu when the width of the screen is below 1100 pixels.',
    overview_desc:
      'A simple React Project that focuses on the basics of creating a navbar along with a dropdown button and menu when the width of the screen is below 1100 pixels.',
    github_url: 'https://github.com/axense234/Navbar-REACT.git',
    website_url: 'https://navbar-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458509/Screenshot_2026-08-11_172819_lbrykg.png',
      },
    },
  },
  {
    name: 'Modal and Sidebar React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by creating a modal and a sidebar component together.',
    long_desc:
      'A simple React Project that focuses on the basics of react by creating a modal and a sidebar component together.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by creating a modal and a sidebar component together.',
    github_url: 'https://github.com/axense234/Modal-and-Sidebar-REACT.git',
    website_url: 'https://modal-and-sidebar-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458615/Screenshot_2026-08-11_172953_mjbeyg.png',
        ],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458616/Screenshot_2026-08-11_172959_jzhi30.png',
      },
    },
  },
  {
    name: 'Menu React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react, mainly filtering and displaying items.',
    long_desc:
      'A simple React Project that focuses on the basics of react, mainly filtering and displaying items.',
    overview_desc:
      'A simple React Project that focuses on the basics of react, mainly filtering and displaying items.',
    github_url: 'https://github.com/axense234/Menu-REACT.git',
    website_url: 'https://menu-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458784/Screenshot_2026-08-11_173249_czd3s1.png',
      },
    },
  },
  {
    name: 'Color Shades Generator React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react in combination with a specific library.',
    long_desc:
      'A simple React Project that focuses on the basics of react in combination with a specific library.',
    overview_desc:
      'A simple React Project that focuses on the basics of react in combination with a specific library.',
    github_url: 'https://github.com/axense234/Color-Shades-Generator-REACT.git',
    website_url: 'https://color-shades-generator-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786458870/Screenshot_2026-08-11_173424_q0w48u.png',
      },
    },
  },
  {
    name: 'Birthday Reminder React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and info about those people.',
    long_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and info about those people.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by displaying some people and info about those people.',
    github_url: 'https://github.com/axense234/Birthday-Reminder-REACT.git',
    website_url: 'https://birthday-reminder-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786459006/Screenshot_2026-08-11_173637_evnihn.png',
      },
    },
  },
  {
    name: 'Accordion React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of React (components/props/conditional rendering) and also on a simple toggle component functionality.',
    long_desc:
      'A simple React Project that focuses on the basics of React (components/props/conditional rendering) and also on a simple toggle component functionality.',
    overview_desc:
      'A simple React Project that focuses on the basics of React (components/props/conditional rendering) and also on a simple toggle component functionality.',
    github_url: 'https://github.com/axense234/Accordion-REACT.git',
    website_url: 'https://accordion-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786459125/Screenshot_2026-08-11_173836_tueuvm.png',
      },
    },
  },
  {
    name: 'Rock Paper Scissors React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react by building a rock paper scissors game.',
    long_desc:
      'A simple React Project that focuses on the basics of react by building a rock paper scissors game.',
    overview_desc:
      'A simple React Project that focuses on the basics of react by building a rock paper scissors game.',
    github_url: 'https://github.com/axense234/Rock-Paper-Scissors-REACT.git',
    website_url: 'https://rock-paper-scissors-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786459231/Screenshot_2026-08-11_174018_xgkhqr.png',
      },
    },
  },
  {
    name: 'Reviews React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      "A simple React Project that focuses on the basics of react by handling data and displaying it based on that specific data item's id.",
    long_desc:
      "A simple React Project that focuses on the basics of react by handling data and displaying it based on that specific data item's id.",
    overview_desc:
      "A simple React Project that focuses on the basics of react by handling data and displaying it based on that specific data item's id.",
    github_url: 'https://github.com/axense234/Reviews-REACT',
    website_url: 'https://reviews-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786459361/Screenshot_2026-08-11_174234_p1ig7k.png',
      },
    },
  },
  {
    name: 'Cart React',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple React Project that focuses on the basics of react, mainly the useReducer hook and folder structure.',
    long_desc:
      'A simple React Project that focuses on the basics of react, mainly the useReducer hook and folder structure.',
    overview_desc:
      'A simple React Project that focuses on the basics of react, mainly the useReducer hook and folder structure.',
    github_url: 'https://github.com/axense234/Cart-REACT.git',
    website_url: 'https://cart-react-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['react', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786459457/Screenshot_2026-08-11_174409_kwinfq.png',
      },
    },
  },
  {
    name: 'Simple Counter JS',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering a counter based on a value.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering a counter based on a value.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering a counter based on a value.',
    github_url: 'https://github.com/axense234/Simple-Counter-JS.git',
    website_url: 'https://simple-counter-js-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460102/Screenshot_2026-08-11_175448_dfrcgu.png',
      },
    },
  },
  {
    name: 'Reviews JS',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering html based on external data.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering html based on external data.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with dynamically rendering html based on external data.',
    github_url: 'https://github.com/axense234/Reviews-JS.git',
    website_url: 'https://reviews-js-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460206/Screenshot_2026-08-11_175638_b4nget.png',
      },
    },
  },
  {
    name: 'Color Flipper JS',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS-JS project for playing around with random values, normal colors, rgb colors, hex colors.',
    long_desc:
      'A simple HTML-CSS-JS project for playing around with random values, normal colors, rgb colors, hex colors.',
    overview_desc:
      'A simple HTML-CSS-JS project for playing around with random values, normal colors, rgb colors, hex colors.',
    github_url: 'https://github.com/axense234/Color-Flipper-JS.git',
    website_url: 'https://color-flipper-js-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'js', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460311/Screenshot_2026-08-11_175756_gzdrgz.png',
      },
    },
  },
  {
    name: 'Navbar',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS project for creating my first navbar component ever.',
    long_desc:
      'A simple HTML-CSS project for creating my first navbar component ever.',
    overview_desc:
      'A simple HTML-CSS project for creating my first navbar component ever.',
    github_url: 'https://github.com/axense234/Navbar.git',
    website_url: 'https://navbar-beginner-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460524/Screenshot_2026-08-11_180156_h7x8qr.png',
      },
    },
  },
  {
    name: 'Seasons',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS project for playing around with layout/on hover animations.',
    long_desc:
      'A simple HTML-CSS project for playing around with layout/on hover animations.',
    overview_desc:
      'A simple HTML-CSS project for playing around with layout/on hover animations.',
    github_url: 'https://github.com/axense234/Seasons.git',
    website_url: 'https://seasons-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460656/Screenshot_2026-08-11_180407_w5cj4q.png',
      },
    },
  },
  {
    name: 'Landing Page',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS project for improving my layout skills / design skills.',
    long_desc:
      'A simple HTML-CSS project for improving my layout skills / design skills.',
    overview_desc:
      'A simple HTML-CSS project for improving my layout skills / design skills.',
    github_url: 'https://github.com/axense234/Landing-Page.git',
    website_url: 'https://landing-page-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460838/Screenshot_2026-08-11_180711_pjuivj.png',
      },
    },
  },
  {
    name: 'Tribute Page',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS project for playing around with a little bit of layout and css animations.',
    long_desc:
      'A simple HTML-CSS project for playing around with a little bit of layout and css animations.',
    overview_desc:
      'A simple HTML-CSS project for playing around with a little bit of layout and css animations.',
    github_url: 'https://github.com/axense234/Tribute-Page.git',
    website_url: 'https://tribute-page-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1786460954/Screenshot_2026-08-11_180859_kukwcu.png',
      },
    },
  },
  {
    name: 'Survey Form',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A simple HTML-CSS project for playing around with form controls.',
    long_desc:
      'A simple HTML-CSS project for playing around with form controls.',
    overview_desc:
      'A simple HTML-CSS project for playing around with form controls.',
    github_url: 'https://github.com/axense234/Survey-Form',
    website_url: 'https://survey-form-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1789307615/Screenshot_2026-09-13_165326_ungw1v.png',
      },
    },
  },
  {
    name: 'Parallax Website',
    topics: ['HIGHSCHOOL'],
    short_desc: 'A simple HTML-CSS project for applying the parallax effect.',
    long_desc: 'A simple HTML-CSS project for applying the parallax effect.',
    overview_desc:
      'A simple HTML-CSS project for applying the parallax effect.',
    github_url: 'https://github.com/axense234/Parallax-Website',
    website_url: 'https://parallax-website-ca.netlify.app/',
    skills: {
      connect: connectProjectTech(['html', 'css']),
    },
    images: {
      create: {
        screenshots: [],
        thumb:
          'https://res.cloudinary.com/birthdayreminder/image/upload/v1789307744/Screenshot_2026-09-13_165535_bprtov.png',
      },
    },
  },
  {
    name: 'Django Math Site',
    topics: ['HIGHSCHOOL'],
    short_desc: 'Practice project done using Python with Django.',
    long_desc: 'Practice project done using Python with Django.',
    overview_desc: 'Practice project done using Python with Django.',
    github_url: 'https://github.com/axense234/Django-Math-Site',
    skills: {
      connect: connectProjectTech(['django', 'python']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
  {
    name: 'Python Login System',
    topics: ['HIGHSCHOOL'],
    short_desc: 'Made a python login system from simple to advanced.',
    long_desc: 'Made a python login system from simple to advanced.',
    overview_desc: 'Made a python login system from simple to advanced.',
    github_url: 'https://github.com/axense234/Python-Login-System',
    skills: {
      connect: connectProjectTech(['python']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
  {
    name: 'Python Blackjack Game',
    topics: ['HIGHSCHOOL'],
    short_desc:
      'A blackjack game which i have completed during quarantine in online classes. To play run the Maingame.py file.',
    long_desc:
      'A blackjack game which i have completed during quarantine in online classes. To play run the Maingame.py file.',
    overview_desc:
      'A blackjack game which i have completed during quarantine in online classes. To play run the Maingame.py file.',
    github_url: 'https://github.com/axense234/Python-Blackjack-Game',
    skills: {
      connect: connectProjectTech(['python']),
    },
    images: {
      create: {
        screenshots: [],
        thumb: '',
      },
    },
  },
];
