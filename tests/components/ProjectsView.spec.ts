import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ProjectsView from '@/components/views/ProjectsView.vue'

describe('ProjectsView', () => {
  it('renders 8 featured projects and 4 complementary projects by default', () => {
    const wrapper = mount(ProjectsView, {
      props: { activeTechFilter: null },
    })

    expect(wrapper.text()).toContain('Études de cas phares (8)')
    expect(wrapper.text()).toContain('Réalisations complémentaires (4)')
    expect(wrapper.text()).toContain('NaturSQL')
    expect(wrapper.text()).toContain('PixelHub')
  })

  it('filters projects by category when clicking a category pill', async () => {
    const wrapper = mount(ProjectsView, {
      props: { activeTechFilter: null },
    })

    const iaButton = wrapper.findAll('button').find((btn) => btn.text() === 'IA')
    expect(iaButton).toBeDefined()
    await iaButton!.trigger('click')

    expect(wrapper.text()).toContain('Études de cas phares (2)')
    expect(wrapper.text()).toContain('NaturSQL')
    expect(wrapper.text()).toContain('AstroPhoto FITS Processor')
    expect(wrapper.text()).not.toContain('PixelHub')
  })

  it('applies activeTechFilter prop and emits clearTechFilter on click', async () => {
    const wrapper = mount(ProjectsView, {
      props: { activeTechFilter: 'Go' },
    })

    expect(wrapper.text()).toContain('Repo-Doctor')
    expect(wrapper.text()).not.toContain('PixelHub')
    expect(wrapper.text()).not.toContain('NaturSQL')

    const clearBtn = wrapper.get('button[aria-label="Retirer le filtre technologique"]')
    await clearBtn.trigger('click')
    expect(wrapper.emitted('clearTechFilter')).toHaveLength(1)
  })

  it('emits openProject with slug when clicking a featured project card', async () => {
    const wrapper = mount(ProjectsView, {
      props: { activeTechFilter: null },
    })

    const natursqlCard = wrapper.findAll('button').find((btn) => btn.text().includes('NaturSQL'))
    expect(natursqlCard).toBeDefined()
    await natursqlCard!.trigger('click')

    expect(wrapper.emitted('openProject')).toEqual([['natursql']])
  })
})
