import { CAFE_INFO } from '../data/menuData';

/**
 * Generates and downloads a standard vCard (.vcf) file so visitors can save
 * Prajwal Kumar / Pradya Cafe House directly into iOS or Android Contacts.
 */
export function downloadCafeVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:Kumar;Prajwal;;;`,
    `FN:${CAFE_INFO.name} (${CAFE_INFO.founder})`,
    `ORG:${CAFE_INFO.name}`,
    `TITLE:Founder & Host`,
    `TEL;TYPE=CELL,VOICE:+91${CAFE_INFO.phone}`,
    `EMAIL;TYPE=WORK,INTERNET:${CAFE_INFO.email}`,
    `ADR;TYPE=WORK:;;RWF West Colony, Yelahanka New Town;Bengaluru;Karnataka;560064;India`,
    `NOTE:${CAFE_INFO.tagline} | Open Daily ${CAFE_INFO.hours.daily}`,
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pradya-Cafe-House-Prajwal-Kumar.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
