import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { shortDay, today } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/home'
import { signup } from '../../mocks/api/app-signup'
import { site } from '../../mocks/api/app-site'

const { content } = sampleData
/** 스토리는 어느 날 열어도 신청을 받는 기간이다. */
const open = { ...content, notify: { ...content.notify, until: '2099-12-31', deleteAfter: '2100-01-31' } }
const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  args: { today: today() },
  parameters: { nextjs: { navigation: { pathname: '/' } } },
  beforeEach: () => {
    localStorage.clear()
    signup.find.mockResolvedValue(null)
    site.find.mockResolvedValue(open)
  },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Written: Story = {
  name: '한 줄 써 보기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const line = '귤이 달다'
    await userEvent.type(await canvas.findByLabelText(content.demo.question), line)
    await userEvent.click(canvas.getByRole('button', { name: '주머니에 넣기' }))
    await expect(await canvas.findByText('넣었어요')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('tab', { name: '한 해' }))
    const slider = await waitFor(() => canvas.getByRole('slider', { name: '날짜 고르기' }), { timeout: 4000 })
    await expect(slider).toHaveAttribute('aria-valuetext', `${shortDay(today())}, ${line}`)
  },
}
export const SignedUp: Story = {
  name: '출시 알림 신청',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = await canvas.findByRole('button', { name: '출시 알림 신청하기' })
    await userEvent.type(canvas.getByRole('textbox', { name: '이메일' }), 'hong@example.com')
    await userEvent.click(canvas.getByRole('button', { name: '아이폰' }))
    await userEvent.click(submit)
    await expect(signup.send).not.toHaveBeenCalled()
    await userEvent.click(canvas.getAllByRole('checkbox')[0])
    await userEvent.click(submit)
    await expect(signup.send).toHaveBeenCalledWith(
      { email: 'hong@example.com', device: 'ios', marketing: false, agreed: true },
      null,
    )
    await expect(await canvas.findByRole('button', { name: '신청 취소' })).toBeVisible()
  },
}
export const Closed: Story = {
  name: '신청 마감',
  beforeEach: () => {
    site.find.mockResolvedValue({ ...content, notify: { ...content.notify, until: '2020-01-01' } })
  },
}
export const Released: Story = {
  name: '앱이 나온 뒤',
  beforeEach: () => {
    site.find.mockResolvedValue({
      ...open,
      launch: {
        ...content.launch,
        ios: { url: 'https://apps.apple.com/kr/app/id0000000000', badge: null },
        android: { url: 'https://play.google.com/store/apps/details?id=com.example', badge: null },
      },
      sections: content.sections.map((item) => ({ ...item, on: item.kind !== 'notify' })),
    })
  },
}
export const Reordered: Story = {
  name: '구간을 끄고 순서를 바꿈',
  beforeEach: () => {
    site.find.mockResolvedValue({
      ...open,
      sections: content.sections.toReversed().map((item) => ({ ...item, on: item.kind !== 'seasons' })),
    })
  },
}
