/**
 * POST /api/send-email — replaces public/send-email.php.
 *
 * Delivers proposal (quote) and callback form submissions to
 * info@aldhaferinternational.com through Hostinger SMTP via Nodemailer,
 * with Reply-To set to the sender. Accepts JSON (and urlencoded) bodies and
 * returns { status, message, referenceId? } like the old PHP endpoint.
 *
 * Env: SMTP_HOST (default smtp.hostinger.com), SMTP_PORT (default 465),
 *      SMTP_USER, SMTP_PASS (required).
 */

import express, { Request, Response, Router } from 'express';
import nodemailer, { Transporter } from 'nodemailer';

const TO_ADDRESS = 'info@aldhaferinternational.com';
const FALLBACK_CONTACT =
  'Please email info@aldhaferinternational.com directly or call +968-91175743.';

const DIVISIONS: Record<string, { label: string; prefix: string }> = {
  'tank-calibration': { label: 'Tank Calibration & ATG', prefix: 'ADT-3DLS' },
  'civil-water': { label: 'Civil & Water Engineering', prefix: 'ADC-WRE' },
  'advisory-training': { label: 'Feasibility & Training', prefix: 'ADA-FEAS' },
  'industrial-trading': { label: 'Industrial Trading', prefix: 'ADI-TRD' },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Single-line field: strip control chars (blocks header injection), collapse spaces. */
function cleanLine(raw: unknown, max = 200): string {
  if (typeof raw !== 'string' && typeof raw !== 'number') return '';
  return String(raw)
    .replace(/[\x00-\x1F\x7F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function cleanMultiline(raw: unknown, max = 5000): string {
  if (typeof raw !== 'string' && typeof raw !== 'number') return '';
  return String(raw)
    .replace(/\r\n?/g, '\n')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, '')
    .trim()
    .slice(0, max);
}

let transporter: Transporter | undefined;
function getTransporter(): Transporter | undefined {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return undefined;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return transporter;
}

type Reply = { status: 'success' | 'error'; message: string; referenceId?: string };
const send = (res: Response, code: number, body: Reply) =>
  res.status(code).set('Cache-Control', 'no-store').json(body);

async function handleSendEmail(req: Request, res: Response): Promise<void> {
  const input = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

  const rawEmail = typeof input.email === 'string' ? input.email : '';
  if (/[\r\n\0]/.test(rawEmail)) {
    send(res, 400, { status: 'error', message: 'Invalid email address format.' });
    return;
  }
  const email = cleanLine(rawEmail, 254);
  if (!EMAIL_PATTERN.test(email)) {
    send(res, 400, { status: 'error', message: 'Please enter a valid corporate email address.' });
    return;
  }

  const formType = cleanLine(input.formType ?? 'proposal', 32);
  const submittedAt = `${new Date().toISOString().replace('T', ' ').slice(0, 19)} UTC`;

  let subject: string;
  let lines: string[];
  let referenceId = '';

  if (formType === 'callback') {
    subject = `Engineering Callback Request - ${email}`;
    lines = [
      'Al-Dhafer International Engineering Desk,',
      '',
      'A visitor requested an engineering callback via the website footer form:',
      '',
      `Business Email: ${email}`,
      `Submitted At: ${submittedAt}`,
    ];
  } else {
    const fullName = cleanLine(input.fullName, 150);
    if (fullName.length < 2) {
      send(res, 400, { status: 'error', message: 'Please enter your full name or engineering contact.' });
      return;
    }
    const organization = cleanLine(input.organization, 200);
    if (organization.length < 2) {
      send(res, 400, { status: 'error', message: 'Please specify your company or authority name.' });
      return;
    }
    const phone = cleanLine(input.phone, 50);
    if (phone && phone.replace(/\D+/g, '').length < 7) {
      send(res, 400, {
        status: 'error',
        message: 'If provided, please enter a valid contact number (at least 7 digits).',
      });
      return;
    }
    const divisionKey = cleanLine(input.division ?? 'tank-calibration', 64);
    const division = DIVISIONS[divisionKey];
    if (!division) {
      send(res, 400, { status: 'error', message: 'Please select a valid service division.' });
      return;
    }
    const location = cleanLine(input.location, 200) || 'Muscat, Oman';
    const scopeSummary = cleanMultiline(input.scopeSummary);
    if (scopeSummary.length < 12) {
      send(res, 400, {
        status: 'error',
        message: 'Please provide at least 12 characters describing your site or project scope.',
      });
      return;
    }

    const rawRef = cleanLine(input.referenceId, 64);
    referenceId = /^[A-Z0-9-]+$/.test(rawRef)
      ? rawRef
      : `${division.prefix}-${new Date().getUTCFullYear()}-${String(Date.now()).slice(-5)}`;

    subject = `Technical Proposal Request [${referenceId}] - ${division.label} (${organization})`;
    lines = [
      'Al-Dhafer International Engineering Desk,',
      '',
      'A new Technical Proposal Request has been submitted through the website:',
      '',
      `Reference ID: ${referenceId}`,
      `Submitted At: ${submittedAt}`,
      `Service Division: ${division.label}`,
      `Full Name: ${fullName}`,
      `Company / Authority: ${organization}`,
      `Corporate Email: ${email}`,
      `Direct Phone: ${phone || 'Not provided'}`,
      `Project Location: ${location}`,
      '',
      'Technical Scope & Tank / Site Details:',
      scopeSummary,
    ];
  }

  const mailer = getTransporter();
  if (!mailer) {
    console.error('send-email: SMTP_USER / SMTP_PASS are not set');
    send(res, 500, {
      status: 'error',
      message: `The mail server is not configured right now. ${FALLBACK_CONTACT}`,
    });
    return;
  }

  try {
    await mailer.sendMail({
      from: { name: 'Al-Dhafer International Website', address: process.env.SMTP_USER as string },
      to: TO_ADDRESS,
      replyTo: email,
      subject,
      text: lines.join('\n'),
    });
  } catch (err) {
    console.error('send-email: SMTP delivery failed', err);
    send(res, 502, {
      status: 'error',
      message: `Unable to send your request via the mail server right now. ${FALLBACK_CONTACT}`,
    });
    return;
  }

  send(res, 200, {
    status: 'success',
    message: `Your request has been delivered to ${TO_ADDRESS}.`,
    ...(referenceId ? { referenceId } : {}),
  });
}

/** Very small in-memory rate limit: 5 submissions per IP per 10 minutes. */
function rateLimit() {
  const WINDOW_MS = 10 * 60 * 1000;
  const MAX = 5;
  const hits = new Map<string, number[]>();
  return (req: Request, res: Response, next: () => void) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX) {
      send(res, 429, {
        status: 'error',
        message: `Too many requests. Please wait a few minutes. ${FALLBACK_CONTACT}`,
      });
      return;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) hits.clear();
    next();
  };
}

export function sendEmailRouter(): Router {
  const router = express.Router();
  router.post(
    '/',
    express.json({ limit: '50kb' }),
    express.urlencoded({ extended: false, limit: '50kb' }),
    rateLimit(),
    (req, res, next) => {
      handleSendEmail(req, res).catch(next);
    },
  );
  router.all('/', (_req, res) => {
    res.setHeader('Allow', 'POST');
    send(res, 405, { status: 'error', message: 'Method not allowed. Please submit the form using POST.' });
  });
  return router;
}
