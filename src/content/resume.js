// DRAFT — resume data mirrors experience.js and is finalized in the co-writing phase.
import { experience, education, skills } from './experience.js'
import { hero } from './hero.js'

export const resume = {
  name: hero.name,
  title: hero.title,
  location: hero.location,
  links: hero.links,
  summary:
    '[DRAFT — 2-3 sentence professional summary, co-written: product/UX leadership + hands-on AI builder credibility.]',
  experience,
  education,
  skills,
}
