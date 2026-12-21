/** Course certificates, and the real name they're printed with. */
import { useCallback } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import type { CertificateNameState } from '@/lib/certificates/name';
import { certificateImagePath, verifyUrl, type Certificate, type CourseCertificateStatus } from '@/lib/certificates/types';
import { api, apiOrigin } from './api';
import { send } from './share';

const ROOT = '/api/certificates';
const NAME = `${ROOT}/name`;

export const useCertificates = () => useSWR<Certificate[]>(`${ROOT}/mine`);
export const useCertificateName = (on = true) => useSWR<CertificateNameState>(on ? NAME : null);
/** Asking is what issues it, once every lesson is done. */
export const useCourseCertificate = (courseId: string | null) => useSWR<CourseCertificateStatus>(courseId ? `${ROOT}/course/${courseId}` : null);

/** Saves the name, which also redraws every certificate they hold and issues any that were waiting. */
export function useSaveCertificateName() {
  const { mutate } = useSWRConfig();
  return useCallback(
    async (name: string) => {
      const next = await api<CertificateNameState>(NAME, { method: 'PUT', body: { name, confirm: true } });
      await mutate(NAME, next, { revalidate: false });
      await mutate((key) => typeof key === 'string' && key.startsWith(`${ROOT}/`) && key !== NAME);
      return next;
    },
    [mutate],
  );
}

export type NameMode = 'claim' | 'confirm' | 'edit' | 'locked';
export function nameMode(s: CertificateNameState): NameMode {
  if (s.confirmedAt) return s.canEdit ? 'edit' : 'locked';
  return s.held > 0 && s.earnedUnclaimed === 0 ? 'confirm' : 'claim';
}

/** The picture itself. It's kept for a day along the way, so a corrected name gets an address of its own. */
export const certificatePicture = (c: Certificate) => `${apiOrigin}${certificateImagePath(c.code)}?v=${[...c.data.learnerName].reduce((n, ch) => (n * 31 + (ch.codePointAt(0) ?? 0)) % 99_991, 7)}`;

export const shareCertificate = (c: Certificate) =>
  send({ picture: certificatePicture(c), name: `teyro-certificate-${c.code}.png`, words: `I finished ${c.data.courseTitle} on Teyro. Here's my certificate: ${verifyUrl(c.code, apiOrigin)}` });
