import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../api/client'

export const usePublicPage = (slug) =>
  useQuery({ queryKey: ['public', slug], queryFn: () => api(`/api/public/pages/${slug}`), retry: false, enabled: !!slug })

export const useDefaultSlug = () => useQuery({ queryKey: ['default-slug'], queryFn: () => api('/api/public/default') })

export const track = (slug, kind, lang) =>
  api(`/api/public/pages/${slug}/events`, { method: 'POST', body: { kind, lang } }).catch(() => {})

export const useSubmitLead = (slug) =>
  useMutation({ mutationFn: (body) => api(`/api/public/pages/${slug}/leads`, { method: 'POST', body }) })
