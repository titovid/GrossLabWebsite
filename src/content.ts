import lab from './data/lab.json';
import members from './data/people.json';
import projects from './data/projects.json';
import publications from './data/publications.json';

export { lab };
export const people = members.filter(m => m.status !== 'draft').sort((a,b) => a.order-b.order);
export const pi = people.find(m => m.id === lab.pi)!;
export const current = projects.filter(p => p.status === 'current');
export const papers = publications.filter(p => p.group !== 'draft').sort((a,b) => b.date.localeCompare(a.date));
export type Page = keyof typeof lab.pages;
export const url = (page:Page) => import.meta.env.DEV
  ? (page === 'index' ? '/' : '/' + page)
  : './' + page + '.html';
export const phone = (number:string) => 'tel:+1' + number.replace(/\D/g, '');
