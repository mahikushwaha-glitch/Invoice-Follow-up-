/**
 * Code Catalyst project configuration.
 *
 * Edit the three URLs below to wire up your repository, live automation,
 * and demo video. Leave any field empty ("") to show a "Coming soon" state.
 * Never place API keys, tokens, or credentials in this file.
 */

export const GITHUB_URL =
  'https://github.com/Sajalnema2906/Small-supplier-invoice-to-follow-up-workflow';
export const AUTOMATION_URL = 'https://guffyxd.app.n8n.cloud/webhook/website-trigger';
export const YOUTUBE_URL = '';
export const DEMO_VIDEO_URL = '/assets/aistudio/Demo_34d588c7.mp4';

export const PROJECT_DETAILS = {
  team: 'Code Catalyst',
  teamId: 'HLT-W26-RLTN7',
  problemId: 'HLT-AUT-33',
  problemStatement: 'Small supplier invoice-to-follow-up workflow',
  description:
    'Small suppliers may track invoices, deliveries and payments in separate tools. Unpaid or disputed orders can be missed when follow-ups are done manually.',
} as const;

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  nodeType: string;
}

/**
 * Editable outline of the n8n workflow displayed in the Solution section.
 */
export const DEFAULT_WORKFLOW_OUTLINE: WorkflowStage[] = [
  {
    id: 'invoice',
    step: '01',
    title: 'Invoice',
    summary: 'Capture incoming supplier invoice details as the starting point of the workflow.',
    nodeType: 'Trigger / Input',
  },
  {
    id: 'delivery-check',
    step: '02',
    title: 'Delivery check',
    summary: 'Match each invoice against delivery records to surface missing or disputed orders.',
    nodeType: 'Check / Lookup',
  },
  {
    id: 'payment-check',
    step: '03',
    title: 'Payment check',
    summary: 'Review payment status to identify orders that remain unpaid.',
    nodeType: 'Condition / Check',
  },
  {
    id: 'follow-up',
    step: '04',
    title: 'Follow-up',
    summary: 'Trigger a clear follow-up step for unpaid or disputed orders instead of relying on manual tracking.',
    nodeType: 'Action / Output',
  },
];

/**
 * Extracts a YouTube video ID from common URL formats for safe embedding.
 */
export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }

    if (hostname === 'youtube.com' || hostname === 'm.youtube.com' || hostname === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live') &&
        segments[1] &&
        /^[a-zA-Z0-9_-]{6,15}$/.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Validates that an external link uses an http(s) URL before rendering it.
 */
export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}
