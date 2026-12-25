import { fn } from 'storybook/test'
import type { SignupAPI } from '../../../src/services/app/api/signup'

export const signup = {
  send: fn<SignupAPI['send']>(async () => ({ token: 'story'.padEnd(32, '-') })),
  find: fn<SignupAPI['find']>(async () => null),
  withdraw: fn<SignupAPI['withdraw']>(async () => {}),
} satisfies SignupAPI
