import { keepPreviousData, model, query } from '@comwit/state'
import { signup as api, type SignupList } from '@/services/admin/api/signup'
import type { SignupArgs, SignupState } from './types'

const LIMIT = 30

export const signup = model<SignupState>({
  list: query<SignupList, SignupArgs>({
    initialData: {
      items: [],
      total: 0,
      page: 1,
      limit: LIMIT,
      totalPages: 0,
      summary: { total: 0, marketing: 0, devices: [], until: '', deleteAfter: '' },
    },
    queryFn: ({ marketing, page }) => api.findAll({ marketing }, { page, limit: LIMIT }),
    placeholderData: keepPreviousData,
  }),
  marketing: null,
  page: 1,
  isSaving: false,
})
