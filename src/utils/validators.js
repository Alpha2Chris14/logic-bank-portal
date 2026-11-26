export const ID_TYPES = {
  passport: { label: 'International Passport', pattern: /^[A-Z]\d{8}$/, hint: 'e.g. A12345678', sample: 'passport' },
  driver: { label: "Driver's License", pattern: /^[A-Z]{3}[A-Z0-9]{5,12}$/, hint: 'e.g. ABC12345678' },
  voter: { label: 'Voters Card', pattern: /^[A-Z0-9]{10,19}$/, hint: '10 to 19 characters' },
  nin: { label: 'NIN Slip', pattern: /^\d{11}$/, hint: '11 digits' },
};
export const MAX_FILE_MB = 10;
export const FILE_TYPES = ['image/jpeg', 'application/pdf'];
export const isAccount = (v) => /^\d{10}$/.test(v);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(\+234|0)[789]\d{9}$/;

export function validateFile(file, required = true) {
  if (!file) return required ? 'This document is required' : '';
  if (!FILE_TYPES.includes(file.type)) return 'Only PDF and JPG files are supported';
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `File must be ${MAX_FILE_MB}MB or smaller`;
  return '';
}

/** Per-field-type validators. Return an error string or ''. */
const RULES = {
  nin: (v) => (/^\d{11}$/.test(v || '') ? '' : 'NIN must be 11 digits'),
  text: (v, f) => ((v || '').trim().length >= (f.min || 1) ? '' : `${f.label.replace(/ as written.*/i, '')} is required`),
  select: (v, f) => (v ? '' : `Select ${f.label.toLowerCase()}`),
  email: (v) => (EMAIL.test(v || '') ? '' : 'Enter a valid email address'),
  confirm: (v, f, form) => (v === form[f.of] && v ? '' : 'Email addresses do not match'),
  phone: (v, f) => (!v && f.optional ? '' : PHONE.test((v || '').replace(/\s/g, '')) ? '' : 'Enter a valid Nigerian phone number'),
  dob: (v) => {
    if (!v) return 'Enter your new date of birth';
    const d = new Date(v), age = (Date.now() - d) / 31557600000;
    return d > new Date() ? 'Date of birth cannot be in the future' : age < 18 ? 'You must be at least 18 years old' : '';
  },
  idType: (v) => (v ? '' : 'Select an identity document type'),
  idNumber: (v, f, form) => {
    if (!v) return 'Enter the identity document number';
    const t = ID_TYPES[form.idType];
    return t && !t.pattern.test(v.toUpperCase()) ? `Invalid ${t.label} number (${t.hint})` : '';
  },
  file: (v, f, form, svc) => (svc.extras ? validateFile(v, false) : validateFile(v)),
  selfie: (v) => validateFile(v),
  otp: (v) => (v ? '' : 'Verify this to continue'),
};

export function validateForm(service, form) {
  const e = {};
  for (const f of service.fields) {
    if (f.type === 'bvn') continue;
    if (f.type === 'idUploads') {
      const a = validateFile(form.front), b = validateFile(form.back);
      if (a) e.front = a; if (b) e.back = b; continue;
    }
    const msg = RULES[f.type]?.(form[f.key], f, form, service);
    if (msg) e[f.key] = msg;
  }
  if (!form.accepted) e.accepted = 'Please accept the Terms & Conditions';
  return e;
}

export const OUTSTANDING = {
  occupation: ['Banker', 'Engineer', 'Trader', 'Civil Servant', 'Student', 'Other'],
  business: ['Employee', 'Self-employed', 'Business owner', 'Unemployed'],
  turnover: ['Below 1,000,000', '1,000,000 - 2,000,000', '2,000,000 - 5,000,000', 'Above 5,000,000'],
};
export function validateOutstanding(o) {
  const e = {};
  if (!o.occupation) e.occupation = 'Select your occupation';
  if (!o.business) e.business = 'Select your nature of business';
  return e;
}
