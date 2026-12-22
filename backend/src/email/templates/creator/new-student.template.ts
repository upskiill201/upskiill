import { RenderedEmail } from '../../types';
import { clip, ctaButton, escapeHtml, lessonCard, paragraph, renderEmail, safeName } from '../shared';

export interface NewStudentEmailData {
  firstName: string;
  courseName: string;
  studentsCount: number;
  studioUrl: string;
}

export function renderNewStudentEmail(data: NewStudentEmailData): RenderedEmail {
  return renderEmail({
    subject: 'Someone just joined your course',
    preheader: `A new learner in ${data.courseName}`,
    scene: 'studio',
    headline: `Someone just joined your course, ${safeName(data.firstName)}`,
    bodyHtml: `
      ${lessonCard({
        label: 'Your course',
        title: escapeHtml(clip(data.courseName)),
        sub: `${data.studentsCount} ${data.studentsCount === 1 ? 'learner' : 'learners'} so far`,
        icon: 'friends',
      })}
      ${paragraph('A hello from you in the community goes a long way with somebody new.')}
      ${ctaButton('Open Creator Studio', data.studioUrl)}
    `,
  });
}
