import { jsPDF, TextOptionsLight } from 'jspdf';
import { myself, sections } from '../configs';
import {
  EducationItem,
  ExternalLinkItem,
  ParagraphItem,
  ProjectItem,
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
    addText(cv, `${title} | ${organization}`, {
      fontStyle: FontStyles.bold,
    });
    addText(cv, showResults ? `${period} - ${result}` : period);
  });
  addEmptySpace(cv);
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

const createCV = (): jsPDF => {
  const cv = new jsPDF('p', 'mm', [297, 210]);
  y = pageInitYOffset;
  cv.setFont(fontFamily);
  createMySelf(cv);

  sections.forEach((section) => {
    addEmptySpace(cv);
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

    if (section.addNewPageInPdf && y > pageInitYOffset) {
      addNewPage(cv);
    }
  });
  return cv;
};

export default createCV;
