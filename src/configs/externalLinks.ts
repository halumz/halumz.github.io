import uvaImg from '../assets/img/uva.png';
import hackerRankImg from '../assets/img/hackerrank.svg?react';
import linkedInImg from '../assets/img/linkedin.svg?react';
import githubImg from '../assets/img/github.svg?react';
import googlePlayImg from '../assets/img/googleplay.svg?react';

import { ExternalLinkItem } from '../models/Section';

const externalLinks: ExternalLinkItem[] = [
  {
    link: 'https://github.com/halumz',
    title: 'GitHub',
    icon: githubImg,
  },
  {
    link: 'http://uhunt.onlinejudge.org/id/71527',
    title: 'UVA',
    icon: uvaImg,
  },
  {
    link: 'https://www.hackerrank.com/mashuksadman',
    title: 'HackerRank',
    icon: hackerRankImg,
  },
  {
    link: 'https://www.linkedin.com/in/mashuk-sadman-740a3b107/',
    title: 'LinkedIn',
    icon: linkedInImg,
  },
  {
    link: 'https://play.google.com/store/apps/developer?id=Mashuk+Sadman',
    title: 'Google Play',
    icon: googlePlayImg,
  },
];

export default externalLinks;
