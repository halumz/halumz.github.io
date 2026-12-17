import personalInformation from './personalInformation';
import objectives from './objectives';
import awards from './awards';
import education from './education';
import skills from './skills';
import portfolio from './portfolio';
import workExperience from './workExperience';
import externalLinks from './externalLinks';
import { Section } from '../models/Section';

const myself = {
  name: 'Mashuk Sadman',
  profession: 'Staff Software Engineer',
  address: 'Flat-b5, 85B/12A, Dhanmondi, Dhaka, BANGLADESH',
  phone: '+88 01726 634 711',
  email: 'mashuksadman@gmail.com',
  location: 'Dhaka, Bangladesh',
};

const sections: Section[] = [
  {
    id: 'personalInformation',
    type: 'paragraph',
    title: 'Personal Statement',
    items: personalInformation,
  },
  {
    id: 'objectives',
    type: 'paragraph',
    title: 'Objectives',
    items: objectives,
    hideInApp: true,
  },
  {
    id: 'skills',
    type: 'skills',
    title: 'Skills',
    items: skills,
  },
  {
    id: 'workExperience',
    type: 'work',
    title: 'Work Experience',
    items: workExperience,
    addNewPageInPdf: true,
  },
  {
    id: 'portfolio',
    type: 'projects',
    title: 'Portfolio',
    items: portfolio,
  },
  {
    id: 'awards',
    type: 'paragraph',
    title: 'Awards',
    items: awards,
    bullets: true,
    addNewPageInPdf: true,
  },
  {
    id: 'education',
    type: 'education',
    title: 'Education',
    items: education,
    hideInApp: true,
  },
  {
    id: 'externalLinks',
    type: 'links',
    title: 'External Links',
    items: externalLinks,
  },
];

export { myself, sections };
