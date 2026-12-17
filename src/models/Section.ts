import type { FunctionComponent, SVGProps } from 'react';

export interface ParagraphItem {
  details: string;
}

export interface SkillItem {
  title: string;
  skillSet: string[];
}

export interface WorkItem {
  workRole: string;
  organization: string;
  period: string;
  details: string;
  link: string;
}

export interface ProjectItem {
  title: string;
  organization?: string;
  details: string;
  link: string;
  language: string;
}

export interface EducationItem {
  title: string;
  organization: string;
  period: string;
  result: string;
}

export interface ExternalLinkItem {
  title: string;
  link: string;
  // image URL or an SVG imported as a component
  icon: string | FunctionComponent<SVGProps<SVGSVGElement>>;
}

interface SectionBase {
  id: string;
  title: string;
  hideInApp?: boolean; // only in the PDF
  addNewPageInPdf?: boolean; // start a new PDF page after this section
}

// one entry per section; `type` decides the item shape and how it renders
export type Section = SectionBase &
  (
    | { type: 'paragraph'; items: ParagraphItem[]; bullets?: boolean }
    | { type: 'skills'; items: SkillItem[] }
    | { type: 'work'; items: WorkItem[] }
    | { type: 'projects'; items: ProjectItem[] }
    | { type: 'education'; items: EducationItem[] }
    | { type: 'links'; items: ExternalLinkItem[] }
  );
