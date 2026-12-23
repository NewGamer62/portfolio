import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import ContactView from '@/components/views/ContactView.vue'

describe('ContactView', () => {
  it('renders public email and direct profile links', () => {
    const wrapper = mount(ContactView)

    expect(wrapper.text()).toContain('noagaillard0210@gmail.com')

    const links = wrapper.findAll('a')
    const hrefs = links.map((a) => a.attributes('href'))

    expect(hrefs).toContain('mailto:noagaillard0210@gmail.com')
    expect(hrefs).toContain('https://github.com/NewGamer62')
    expect(hrefs).toContain('https://www.linkedin.com/in/noa-gaillard-a7484132b/')
    expect(hrefs).toContain(
      'https://github.com/NewGamer62/CV-as-Code/releases/latest/download/cv_fr.pdf',
    )
  })

  it('copies email to clipboard and displays confirmation label', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const wrapper = mount(ContactView)
    const copyButton = wrapper
      .findAll('button')
      .find((btn) => btn.text().includes("Copier l'email"))

    expect(copyButton).toBeDefined()
    await copyButton!.trigger('click')

    expect(writeText).toHaveBeenCalledWith('noagaillard0210@gmail.com')
    expect(wrapper.text()).toContain('Copié')
  })
})
