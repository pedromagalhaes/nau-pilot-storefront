import { mount } from '@vue/test-utils'
import { it, expect } from 'vitest'
import App from '../App.vue'
it('filters by a trimmed case-insensitive name', async () => {
  const page = mount(App)
  await page.get('input').setValue(' INK ')
  expect(page.findAll('li').map((row) => row.text())).toEqual(['Ink pen'])
})
it('restores all products after an empty search', async () => {
  const page = mount(App)
  await page.get('input').setValue('coffee')
  expect(page.get('[role=status]').text()).toBe('No products found.')
  await page.get('button').trigger('click')
  expect(page.findAll('li')).toHaveLength(3)
  expect(page.find('[role=status]').exists()).toBe(false)
})
