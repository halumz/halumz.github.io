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
  phone: '+88 01726 634 711', // PDF only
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
  },
  {
    id: 'education',
    type: 'education',
    title: 'Education',
    items: education,
    hideInApp: true,
    showResults: true, // set false to hide CGPA/GPA
  },
  {
    id: 'externalLinks',
    type: 'links',
    title: 'External Links',
    items: externalLinks,
  },
];

// section order in the PDF; the site follows the order of `sections`
const pdfSectionOrder: string[] = [
  'personalInformation',
  'objectives',
  'skills',
  'awards',
  'education',
  'workExperience',
  'portfolio',
  'externalLinks',
];

export { myself, sections, pdfSectionOrder };
