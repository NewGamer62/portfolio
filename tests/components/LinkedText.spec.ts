import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LinkedText from '@/components/ide/LinkedText.vue'

describe('LinkedText', () => {
  it('renders mentioned projects as clickable inline buttons and emits slug', async () => {
    const wrapper = mount(LinkedText, {
      props: {
        text: '27/27 tests passants et validé à 100/100 par mon auditeur Git maison Repo-Doctor.',
      },
    })

    const btn = wrapper.get('button')
    expect(btn.text()).toBe('Repo-Doctor')

    await btn.trigger('click')
    expect(wrapper.emitted('openProject')).toEqual([['repo-doctor']])
  })
})
