import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api/client'

export const usePages = () => useQuery({ queryKey: ['pages'], queryFn: () => api('/api/admin/pages') })
export const usePage = (id) => useQuery({ queryKey: ['page', id], queryFn: () => api(`/api/admin/pages/${id}`), enabled: !!id })
export const useStats = (id, days) =>
  useQuery({ queryKey: ['stats', id, days], queryFn: () => api(`/api/admin/pages/${id}/stats?days=${days}`), enabled: !!id })
export const useLeads = (pageId) =>
  useQuery({ queryKey: ['leads', pageId || 'all'], queryFn: () => api(`/api/admin/leads${pageId ? `?page_id=${pageId}` : ''}`) })

function useInvalidate() {
  const qc = useQueryClient()
  return (...keys) => keys.forEach((k) => qc.invalidateQueries({ queryKey: [k] }))
}

export function useCreatePage() {
  const inv = useInvalidate()
  return useMutation({ mutationFn: (body) => api('/api/admin/pages', { method: 'POST', body }), onSuccess: () => inv('pages') })
}

export function useSavePage(id) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body) => api(`/api/admin/pages/${id}`, { method: 'PUT', body }),
    onSuccess: (page) => {
      qc.setQueryData(['page', id], page)
      qc.invalidateQueries({ queryKey: ['pages'] })
    },
  })
}

export function useDuplicatePage() {
  const inv = useInvalidate()
  return useMutation({ mutationFn: (id) => api(`/api/admin/pages/${id}/duplicate`, { method: 'POST' }), onSuccess: () => inv('pages') })
}

export function useDeletePage() {
  const inv = useInvalidate()
  return useMutation({ mutationFn: (id) => api(`/api/admin/pages/${id}`, { method: 'DELETE' }), onSuccess: () => inv('pages', 'leads') })
}

export function useUpdateLead() {
  const inv = useInvalidate()
  return useMutation({
    mutationFn: ({ id, status }) => api(`/api/admin/leads/${id}`, { method: 'PATCH', body: { status } }),
    onSuccess: () => inv('leads'),
  })
}

export function useDeleteLead() {
  const inv = useInvalidate()
  return useMutation({ mutationFn: (id) => api(`/api/admin/leads/${id}`, { method: 'DELETE' }), onSuccess: () => inv('leads', 'pages') })
}

export async function uploadImage(file) {
  const form = new FormData()
  form.append('file', file)
  return api('/api/admin/uploads', { method: 'POST', form })
}

export async function downloadLeadsCsv(pageId) {
  const res = await api(`/api/admin/leads.csv${pageId ? `?page_id=${pageId}` : ''}`, { raw: true })
  const url = URL.createObjectURL(await res.blob())
  const a = Object.assign(document.createElement('a'), { href: url, download: 'leads.csv' })
  a.click()
  URL.revokeObjectURL(url)
}
