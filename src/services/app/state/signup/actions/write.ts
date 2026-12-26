import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { sampleSite } from '@/lib/site-mode'
import { popup } from '@/lib/popup'
import type { SignupInput } from '@/lib/site'
import { signupApi } from '../../source'
import { signup } from '../model'
import type { SignupActions } from '../types'

const TOKEN_KEY = 'site:signup-token'
/** 확인하는 주소: 사이트 주소 뒤에 `#notify=열쇠`. 샵 뒤는 서버로 가지 않는다. */
const HASH = '#notify='

// 저장을 막은 브라우저에서도 신청하고 고치는 일은 되어야 한다.
function readToken(): string | null {
  if (location.hash.startsWith(HASH)) {
    const token = location.hash.slice(HASH.length)
    history.replaceState(history.state, '', location.pathname + location.search)
    keepToken(token)
    return token
  }
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}
function keepToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {}
}

export const writeActions = action<SignupActions>(({ state }) => {
  class WriteActions {
    private model = state(signup)

    async open() {
      if (this.model.isReady) return
      const token = readToken()
      if (token) {
        try {
          this.model.sent = await signupApi.find(token)
          if (this.model.sent) this.model.token = token
          // 지운 신청의 열쇠는 더 갖고 있지 않는다.
          else keepToken(null)
        } catch {
          // 잠깐 끊긴 것일 수 있으니 열쇠는 남겨 둔다. 다시 열면 찾는다.
        }
      }
      this.model.isReady = true
    }

    edit(on: boolean) {
      this.model.isEditing = on
      this.model.error = null
    }

    async send(input: SignupInput) {
      if (this.model.isSending) return
      this.model.isSending = true
      this.model.error = null
      try {
        const { token } = await signupApi.send(input, this.model.token)
        const { agreed: _agreed, ...view } = input
        keepToken(token)
        this.model.token = token
        this.model.sent = view
        this.model.isFresh = true
        this.model.isEditing = false
      } catch (error) {
        this.model.error =
          error instanceof Error ? error.message : '신청 정보를 저장하지 못했습니다. 다시 시도해 주세요.'
      } finally {
        this.model.isSending = false
      }
    }

    async withdraw() {
      const { token } = this.model
      if (!token) return
      const confirmed = await popup.confirm({
        title: '출시 알림 신청을 취소할까요?',
        description: sampleSite
          ? '이 브라우저에 저장한 이메일과 신청 정보를 즉시 삭제합니다.'
          : '이메일과 신청 정보를 즉시 삭제합니다. 신청 기간에는 다시 신청할 수 있습니다.',
        confirmText: '취소하기',
        cancelText: '그대로 두기',
        destructive: true,
      })
      if (!confirmed) return
      try {
        await signupApi.withdraw(token)
      } catch {
        toast.error('신청을 취소하지 못했습니다. 잠시 후 다시 시도해 주세요.')
        return
      }
      keepToken(null)
      this.model.token = null
      this.model.sent = null
      this.model.isEditing = false
      toast.success(sampleSite ? '이 브라우저에서 이메일과 신청 정보를 삭제했습니다.' : '출시 알림 신청을 취소하고 이메일을 삭제했습니다.')
    }
  }
  return new WriteActions()
})
