import { jsPDF, TextOptionsLight } from 'jspdf';
import { myself, sections, pdfSectionOrder } from '../configs';
import {
  ClientProject,
  EducationItem,
  ExternalLinkItem,
  ParagraphItem,
  ProjectItem,
  Section,
  SkillItem,
  WorkItem,
} from '../models/Section';

// jsPDF built-in font; Roboto is not embedded in the PDF
const fontFamily = 'helvetica';
const pageInitYOffset = 20;
const pageInitXOffset = 20;
const pageYOffset = 285;
let y = pageInitYOffset;

enum FontSizes {
  name = 14,
  title = 12,
  default = 10,
}

enum FontStyles {
  bold = 'bold',
  normal = 'normal',
}

enum Spaces {
  block = 3,
  portion = 1,
}

interface AddTextOptions {
  fontStyle?: FontStyles;
  fontSize?: FontSizes;
  url?: string;
  XAxis?: number;
  sameLine?: boolean;
  underline?: boolean;
}

const addNewPage = (cv: jsPDF) => {
  cv.addPage();
  y = pageInitYOffset;
};

// start a new page unless `height` mm still fit on this one; keeps a
// heading together with the first lines that follow it
const keepTogether = (cv: jsPDF, height: number) => {
  if (y + height > pageYOffset && y > pageInitYOffset) {
    addNewPage(cv);
  }
};

// room (mm) a heading needs with what follows it on the same page
enum KeepWithNext {
  heading = 10,
  entry = 18,
  line = 10,
}

// an employer heading stays with its first client project
const workEntryHeight = (projects?: ClientProject[]) =>
  projects ? KeepWithNext.entry * 2 : KeepWithNext.entry;

// room the first entry of a section needs below the section heading
const firstEntryHeight = (section: Section) => {
  switch (section.type) {
    case 'work':
      return workEntryHeight(section.items[0]?.projects);
    case 'projects':
      return KeepWithNext.entry;
    default:
      return KeepWithNext.line;
  }
};

const createTextOptions = (cv: jsPDF): TextOptionsLight => {
  const pageWidth = cv.internal.pageSize.getWidth();
  return {
    align: 'justify',
    maxWidth: pageWidth - 40,
  };
};

const addText = (
  cv: jsPDF,
  text: string | undefined,
  options?: AddTextOptions,
) => {
  const {
    fontStyle = FontStyles.normal,
    fontSize = FontSizes.default,
    url = '',
    XAxis = pageInitXOffset,
    sameLine = false,
    underline = false,
  } = options || {};
  const textOptions = createTextOptions(cv);
  // set the font first: measuring in the previous (e.g. bold heading)
  // font overestimates the lines and leaves blank space
  cv.setFontSize(fontSize);
  cv.setFont(fontFamily, fontStyle);
  const dimension = cv.getTextDimensions(text || '', {
    ...textOptions,
    fontSize,
  });
  // move a paragraph to the next page whole instead of running off it
  keepTogether(cv, Math.ceil(dimension.h));

  if (url) {
    cv.textWithLink(text || '', XAxis, y, { url });
  } else {
    cv.text(text || '', XAxis, y, textOptions);
  }
  if (underline) {
    cv.line(XAxis, y + 1, XAxis + cv.getTextWidth(text || '') + 1, y + 1);
  }
  if (!sameLine) {
    y += Math.ceil(dimension.h) + 2;
  }
  if (y > pageYOffset) {
    addNewPage(cv);
  }
  return dimension;
};

const addEmptySpace = (cv: jsPDF, height = Spaces.block) => {
  y += height;
  if (y > pageYOffset) {
    addNewPage(cv);
  }
};

const createMySelf = (cv: jsPDF) => {
  addText(cv, myself.name, {
    fontSize: FontSizes.name,
    fontStyle: FontStyles.bold,
  });
  addText(cv, myself.profession);
  addText(cv, myself.location);
  addText(cv, myself.email, {
    url: `mailto:${myself.email}`,
    sameLine: true,
  });
  addText(cv, ` | ${myself.phone}`, {
    url: `tel:${myself.phone}`,
    XAxis: pageInitXOffset + cv.getTextWidth(myself.email),
  });
};

const setConfigParagraph = (
  cv: jsPDF,
  data: ParagraphItem[],
  bullets?: boolean,
) => {
  data.forEach(({ details }) => {
    addText(cv, bullets ? `> ${details}` : details);
  });
};

// fixed gap after a bold label, so no viewer's font metrics can close it
const labelGap = 2;

const setConfigSkill = (cv: jsPDF, data: SkillItem[]) => {
  data.forEach(({ title, skillSet }) => {
    const titleText = `${title}:`;
    addText(cv, titleText, {
      fontStyle: FontStyles.bold,
      sameLine: true,
    });
    addText(cv, skillSet.join(', '), {
      XAxis: pageInitXOffset + cv.getTextWidth(titleText) + labelGap,
    });
  });
};

const addStack = (cv: jsPDF, stack?: string[]) => {
  if (stack) {
    addText(cv, `Stack: ${stack.join(', ')}`);
  }
};

const setConfigWorkExperience = (cv: jsPDF, data: WorkItem[]) => {
  data.forEach(
    ({ workRole, organization, details, period, link, stack, projects }) => {
      addEmptySpace(cv, Spaces.portion);
      keepTogether(cv, workEntryHeight(projects));
      addText(cv, `${workRole} | ${organization}`, {
        fontStyle: FontStyles.bold,
        url: link,
        underline: true,
      });
      addText(cv, period);
      if (details) {
        addText(cv, details);
      }
      addStack(cv, stack);
      projects?.forEach((project) => {
        addEmptySpace(cv, Spaces.portion);
        keepTogether(cv, KeepWithNext.entry);
        addText(cv, `${project.client} | ${project.role}`, {
          fontStyle: FontStyles.bold,
        });
        addText(cv, project.period);
        addText(cv, project.details);
        addStack(cv, project.stack);
      });
    },
  );
};

const setConfigPortfolio = (cv: jsPDF, data: ProjectItem[]) => {
  data.forEach(({ title, organization, details, link }) => {
    const text = organization ? `${title} | ${organization}` : title;
    addEmptySpace(cv, Spaces.portion);
    keepTogether(cv, KeepWithNext.entry);
    addText(cv, text, {
      fontStyle: FontStyles.bold,
      url: link,
      underline: true,
    });
    addText(cv, details);
  });
};
const setConfigEducation = (
  cv: jsPDF,
  data: EducationItem[],
  showResults: boolean,
) => {
  data.forEach(({ title, period, result, organization }) => {
    addEmptySpace(cv, Spaces.portion);
    keepTogether(cv, KeepWithNext.line);
    addText(cv, `${title} | ${organization}`, {
      fontStyle: FontStyles.bold,
    });
    addText(cv, showResults ? `${period} - ${result}` : period);
  });
};

const setConfigExternalLinks = (cv: jsPDF, data: ExternalLinkItem[]) => {
  data.forEach(({ title, link }) => {
    const titleText = `${title}: `;
    addText(cv, titleText, {
      fontStyle: FontStyles.bold,
      sameLine: true,
    });
    addText(cv, link, {
      url: link,
      XAxis: pageInitXOffset + cv.getTextWidth(titleText),
      underline: true,
    });
  });
};

// sections in PDF order; a missing or unknown id fails the build
const getPdfSections = () => {
  const missing = sections.filter(({ id }) => !pdfSectionOrder.includes(id));
  if (missing.length) {
    throw new Error(
      `Not in pdfSectionOrder: ${missing.map(({ id }) => id).join(', ')}`,
    );
  }
  return pdfSectionOrder.map((id) => {
    const section = sections.find((item) => item.id === id);
    if (!section) {
      throw new Error(`Unknown section in pdfSectionOrder: ${id}`);
    }
    return section;
  });
};

const createCV = (): jsPDF => {
  const cv = new jsPDF('p', 'mm', [297, 210]);
  y = pageInitYOffset;
  cv.setFont(fontFamily);
  createMySelf(cv);

  getPdfSections().forEach((section) => {
    addEmptySpace(cv);
    keepTogether(cv, KeepWithNext.heading + firstEntryHeight(section));
    addText(cv, section.title, {
      fontStyle: FontStyles.bold,
      fontSize: FontSizes.title,
      underline: true,
    });
    switch (section.type) {
      case 'paragraph':
        setConfigParagraph(cv, section.items, section.bullets);
        break;
      case 'skills':
        setConfigSkill(cv, section.items);
        break;
      case 'work':
        setConfigWorkExperience(cv, section.items);
        break;
      case 'projects':
        setConfigPortfolio(cv, section.items);
        break;
      case 'education':
        setConfigEducation(cv, section.items, section.showResults !== false);
        break;
      case 'links':
        setConfigExternalLinks(cv, section.items);
        break;
    }
  });
  return cv;
};

export default createCV;
