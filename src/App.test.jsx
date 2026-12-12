import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App, { ChunkErrorBoundary } from './App'

test('Skip-Link ist der erste Tab-Stopp und zeigt auf den Hauptinhalt', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.tab()
  const skip = screen.getByRole('link', { name: 'Zum Inhalt springen' })
  expect(skip).toHaveFocus()
  expect(skip).toHaveAttribute('href', '#main')
  const main = screen.getByRole('main')
  expect(main).toHaveAttribute('id', 'main')
  expect(main).toHaveAttribute('tabindex', '-1')
})

test('Ladefehler einer nachgeladenen Seite zeigt Hinweis statt leerer Seite', () => {
  const Broken = () => { throw new Error('Failed to fetch dynamically imported module') }
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
  render(<ChunkErrorBoundary><Broken /></ChunkErrorBoundary>)
  spy.mockRestore()
  expect(screen.getByRole('heading', { name: 'Seite konnte nicht geladen werden' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Seite neu laden' })).toBeInTheDocument()
})
