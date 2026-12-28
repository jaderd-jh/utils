import { describe, expect, it } from 'vitest'
import { isWeChatMiniProgramOnPC } from '../src'

describe('isWeChatMiniProgramOnPC', () => {
  it('recognizes the Windows mini program marker regardless of case', () => {
    const ua = 'Mozilla/5.0 (Windows NT 10.0) MicroMessenger/7.0 MiniProgramEnv/Windows WindowsWechat/WMPF'
    expect(isWeChatMiniProgramOnPC(ua)).toBe(true)
    expect(isWeChatMiniProgramOnPC(ua.toLowerCase())).toBe(true)
  })

  it.each([
    'Mozilla/5.0 (Windows NT 10.0) MicroMessenger/7.0 WindowsWechat',
    'MicroMessenger/8.0 MiniProgramEnv/android',
    'MicroMessenger/8.0 MiniProgramEnv/iOS',
    'MiniProgramEnv/WindowsPhone',
    '',
  ])('rejects unrelated user agents: %s', ua => {
    expect(isWeChatMiniProgramOnPC(ua)).toBe(false)
  })

  it('defaults to the current browser user agent', () => {
    expect(isWeChatMiniProgramOnPC()).toBe(false)
  })
})
