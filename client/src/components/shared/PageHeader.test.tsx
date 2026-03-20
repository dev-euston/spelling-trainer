import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PageHeader from './PageHeader'

describe('PageHeader', () => {
  test('renders the title in h1', () => {
    render(
      <MemoryRouter>
        <PageHeader title="My Title" />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { level: 1, name: 'My Title' })).toBeInTheDocument()
  })

  test('with backTo prop: renders a link with default back label "← Back"', () => {
    render(
      <MemoryRouter>
        <PageHeader title="My Title" backTo="/home" />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: '← Back' })).toBeInTheDocument()
  })

  test('with backTo prop: renders a link with custom backLabel', () => {
    render(
      <MemoryRouter>
        <PageHeader title="My Title" backTo="/home" backLabel="Go Back" />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: 'Go Back' })).toBeInTheDocument()
  })

  test('with backTo prop: link href equals backTo value', () => {
    render(
      <MemoryRouter>
        <PageHeader title="My Title" backTo="/home" />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: '← Back' })).toHaveAttribute('href', '/home')
  })

  test('with onBack prop: renders a button with back label', () => {
    const onBack = vi.fn()
    render(
      <MemoryRouter>
        <PageHeader title="My Title" onBack={onBack} />
      </MemoryRouter>
    )
    expect(screen.getByRole('button', { name: '← Back' })).toBeInTheDocument()
  })

  test('with onBack prop: clicking the button calls onBack', async () => {
    const onBack = vi.fn()
    render(
      <MemoryRouter>
        <PageHeader title="My Title" onBack={onBack} />
      </MemoryRouter>
    )
    await userEvent.click(screen.getByRole('button', { name: '← Back' }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
