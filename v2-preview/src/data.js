/* Loads public/projects.json once and exposes typed accessors.
   Every project on the site comes from this one file, so new work can be
   added without touching code. */

let cache = null
let inflight = null

export async function loadProjects() {
  if (cache) return cache
  if (inflight) return inflight
  inflight = fetch('/projects.json')
    .then((res) => {
      if (!res.ok) throw new Error('Could not load projects.json, status ' + res.status)
      return res.json()
    })
    .then((data) => {
      cache = Array.isArray(data.projects) ? data.projects : []
      return cache
    })
    .catch((err) => {
      inflight = null
      throw err
    })
  return inflight
}

export function getProject(projects, slug) {
  return projects.find((p) => p.slug === slug) || null
}

export function getNextProject(projects, slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return projects[0] || null
  return projects[(i + 1) % projects.length]
}

export function getPrevProject(projects, slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return projects[projects.length - 1] || null
  return projects[(i - 1 + projects.length) % projects.length]
}

export const CATEGORIES = ['All', 'Branding', 'Social Media', 'AI Video', 'Presentations']

export function filterProjects(projects, category) {
  if (!category || category === 'All') return projects
  return projects.filter((p) => p.category === category)
}

export function countByCategory(projects) {
  const counts = { All: projects.length }
  for (const cat of CATEGORIES.slice(1)) {
    counts[cat] = projects.filter((p) => p.category === cat).length
  }
  return counts
}

/* The first media a card shows. Video projects use their main video with
   its poster frame, image projects use their first image. */
export function cardMedia(project) {
  if (project.videos && project.videos.length) {
    const v = project.videos[0]
    return { type: 'video', src: v.src, poster: v.poster || null }
  }
  const img = project.images && project.images[0]
  return { type: 'image', src: img ? img.image : null, poster: null }
}

export function heroMedia(project) {
  const s = project.sections && project.sections.hero_media
  if (s) return s
  return cardMedia(project)
}
