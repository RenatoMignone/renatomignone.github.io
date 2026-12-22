import * as content from './public-content.js';
const images = import.meta.glob('../resources/images/**/*.{png,jpg,jpeg,webp,avif,svg}', { eager: true, import: 'default' });
const projectImages = import.meta.glob('../resources/Projects/**/*.{webp,png,jpg}', { eager: true, import: 'default' });
function resolve(value) {
  if (Array.isArray(value)) return value.map(resolve);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key,
    typeof item === 'string' && (key === 'src' || key === 'darkSrc' || (key === 'href' && item.startsWith('project:')))
      ? item.startsWith('project:') ? projectImages[`../resources/Projects/${item.slice(8)}`] : images[`../resources/images/${item}`] || item
      : resolve(item)]));
}
export const profile = content.profile;
export const bio = content.bio;
export const experience = resolve(content.experience);
export const leadership = resolve(content.leadership);
export const education = resolve(content.education);
export const achievements = resolve(content.achievements);
