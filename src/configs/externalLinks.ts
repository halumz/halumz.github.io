import uvaImg from '../assets/img/uva.png';
import hackerRankImg from '../assets/img/hackerrank.svg?react';
import linkedInImg from '../assets/img/linkedin.svg?react';
import githubImg from '../assets/img/github.svg?react';

import { ExternalLinkItem } from '../models/Section';

const externalLinks: ExternalLinkItem[] = [
  {
    link: 'https://github.com/halumz',
    title: 'Github',
    icon: githubImg,
  },
  {
    link: 'http://uhunt.onlinejudge.org/id/71527',
    title: 'UVA',
    icon: uvaImg,
  },
  {
    link: 'https://www.hackerrank.com/mashuksadman',
    title: 'Hacker Rank',
    icon: hackerRankImg,
  },
  {
    link: 'https://www.linkedin.com/in/mashuk-sadman-740a3b107/',
    title: 'Linkedin',
    icon: linkedInImg,
  },
];

export default externalLinks;
