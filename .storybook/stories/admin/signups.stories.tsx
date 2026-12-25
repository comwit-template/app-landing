import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/signups'
import { resetSignups, signup } from '../../mocks/api/admin-signup'

const meta = {
  id: 'admin-signups',
  title: '어드민/출시 알림 신청',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Marketing: Story = {
  name: '광고 수신 동의만 보기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: /광고 수신 동의/ }))
    await expect(signup.findAll).toHaveBeenLastCalledWith({ marketing: true }, expect.anything())
  },
}
export const Empty: Story = { name: '신청 없음', beforeEach: () => resetSignups([]) }
