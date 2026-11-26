// Declarative description of every journey. Adding a service = adding an entry here.
const REQ_ID = 'Proof of Identity (NIN, International Passport, Driver’s or Voters’ card)';
const BVN_REQ = ['Valid Identity Card', 'Affidavit from country of residence for change of date of birth', 'Affidavit and newspaper publication for change of name'];
const ADDR_REQ = ['Proof of Address (Utility Bill- Phone/Electricity/Gas/ Tax Receipts/ Allocation of room by employer), Driver’s License and Bank Statement'];

const nin = { key: 'nin', type: 'nin', label: 'NIN', ph: 'Enter your NIN' };
const idType = { key: 'idType', type: 'idType', label: 'Identity Document type' };
const idNumber = { key: 'idNumber', type: 'idNumber', label: 'Identity Document number', ph: 'Enter the Identity Document number' };
const idUploads = { key: 'idFiles', type: 'idUploads' };
const bill = { key: 'bill', type: 'file', label: 'Upload your Utility Bill', small: true };
const bvn = { key: 'bvn', type: 'bvn', label: 'BVN' };
const face = { key: 'face', type: 'selfie', label: 'Facial Biometrics' };
const addr = (key, label, ph) => ({ key, type: 'text', label, ph, min: 5 });
const states = ['Lagos', 'Abuja (FCT)', 'Rivers', 'Kano', 'Oyo', 'Enugu', 'Anambra', 'Kaduna'];

export const SERVICES = {
  'account-conversion': { slug: 'account-conversion', icon: 'conv', title: 'Account Conversion Migration', card: 'Account Conversion/ Migration', cta: 'Convert your account',
    reqs: ['BVN', 'NIN', 'Proof of Identity (Notarized if applicable)', 'Proof of Address (Notarized if applicable)'],
    intro: { radio: 'Are you a diaspora customer?', yes: ADDR_REQ, no: ['Proof of Address from country of residence (Notarized)', 'Valid Identity Card'] },
    fields: [nin, idType, idNumber, addr('addr1', 'Address Line 1 as written on Utility Bill', 'Enter your Address Line 1'), addr('addr2', 'Address Line 2 as written on Utility Bill', 'Enter your Address Line 2'), bill, idUploads, bvn, face] },
  'account-upgrade': { slug: 'account-upgrade', icon: 'upg', title: 'Account Upgrade', card: 'Account Upgrade (Tier 1 and 2)', cta: 'Upgrade Tier 1 or Tier 2 account',
    reqs: ['BVN', 'NIN', 'Proof of Identity'], intro: { list: BVN_REQ },
    fields: [nin, idType, idNumber, addr('addr1', 'Address Line 1 as written on utility bills', 'Enter your address line 1'), addr('addr2', 'Address Line 2 as written on utility bills', 'Enter your address line 2'), { key: 'email', type: 'email', label: 'Email Address', ph: 'Enter your email address' }, idUploads, bill, bvn, face] },
  'address-update': { slug: 'address-update', icon: 'addr', title: 'Address Update', card: 'Address Update', cta: 'Update address',
    reqs: ['BVN', 'NIN', 'Proof of Identity', 'Proof of Address'],
    fields: [nin, addr('residential', 'Residential Address', 'Enter your new Address'), addr('addr1', 'Address Line 1', 'Enter your new Address Line 1'), addr('addr2', 'Address Line 2', 'Enter your new Address Line 2'),
      { key: 'state', type: 'select', label: 'State', options: states, def: 'Lagos' }, { key: 'country', type: 'select', label: 'Country', options: ['Nigeria'], def: 'Nigeria' }, bill, bvn, face] },
  'date-of-birth-update': { slug: 'date-of-birth-update', icon: 'dob', title: 'Date of Birth Update', card: 'Date of Birth Update', cta: 'Update your date of birth',
    reqs: ['BVN', 'Valid ID Card', 'Proof of Identity or Court Affidavit'],
    fields: [nin, { key: 'dob', type: 'dob', label: 'New Date of Birth', ph: 'Enter your new date of birth' }, idType, idNumber, idUploads, bill, bvn, face] },
  'dormant-account-reactivation': { slug: 'dormant-account-reactivation', icon: 'dorm', title: 'Dormant Account Reactivation', card: 'Dormant Account Reactivation', cta: 'Reactivate an account',
    reqs: ['BVN', 'NIN', 'Proof of Identity (Notarized if applicable)', 'Proof of Address (Notarized if applicable)'],
    intro: { radio: 'Are you a Nigerian resident?', yes: ADDR_REQ, no: ['Proof of Address from country of residence (Notarized)', 'Valid Identity Card'] },
    fields: [nin, idType, idNumber, addr('addr1', 'Address Line 1 as written on your Utility Bill', 'Enter your address line 1'), addr('addr2', 'Address Line 2 as written on your Utility Bill', 'Enter your address line 2'), idUploads, bill, bvn, face] },
  'email-update': { slug: 'email-update', icon: 'email', title: 'Email Update', card: 'Email Update', cta: 'Update email address',
    reqs: ['BVN', 'NIN'],
    fields: [nin, { key: 'oldEmail', type: 'email', label: 'Old Email', ph: 'Enter your old email address' }, { key: 'newEmail', type: 'email', label: 'New Email', ph: 'Enter your new email address' },
      { key: 'confirmEmail', type: 'confirm', of: 'newEmail', label: 'Confirm New Email', ph: 'Confirm your new email address' },
      { key: 'emailType', type: 'select', label: 'Email Type', options: ['Replacement', 'Additional'], def: 'Replacement' },
      { key: 'emailOtp', type: 'otp', label: 'Email Address verification', target: 'newEmail', targetLabel: 'new email address' }, bvn, face] },
  'identity-document-update': { slug: 'identity-document-update', icon: 'id', title: 'Identity Document Update', card: 'Identity Document Update', cta: 'Update identification document', extras: true,
    reqs: ['BVN', 'NIN', REQ_ID], fields: [nin, idType, idNumber, idUploads] },
  'phone-number-update': { slug: 'phone-number-update', icon: 'phone', title: 'Phone Number Update', card: 'Phone Number Update', cta: 'Update phone number',
    reqs: ['BVN', 'NIN'],
    fields: [nin, { key: 'newPhone', type: 'phone', label: 'New Phone Number', ph: 'Enter your new phone number' },
      { key: 'phoneOtp', type: 'otp', label: 'Phone number verification', target: 'newPhone', targetLabel: 'new phone number' },
      { key: 'oldPhone', type: 'phone', label: 'Old Phone Number (Optional)', ph: 'Enter your old phone number', optional: true }, idType, bill, bvn, face] },
  'bvn-update': { slug: 'bvn-update', icon: 'bvn', title: 'BVN Update', card: 'BVN Update', cta: 'Update your BVN',
    reqs: ['Proof of identity', 'Affidavit'], intro: { list: BVN_REQ },
    fields: [{ key: 'updateType', type: 'select', label: 'Update Type', ph: 'Select your update type', options: ['Change of name', 'Change of date of birth', 'Change of gender'] },
      { key: 'newName', type: 'text', label: 'Enter New Name', ph: 'Enter your new name', min: 3 }, idType, idNumber, idUploads, bill, bvn, face] },
};
export const SERVICE_LIST = ['account-conversion', 'account-upgrade', 'address-update', 'date-of-birth-update', 'dormant-account-reactivation', 'email-update', 'identity-document-update', 'phone-number-update', 'bvn-update'].map((s) => SERVICES[s]);
