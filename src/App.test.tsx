import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows the empty state on first load', () => {
    render(<App />)
    expect(screen.getByText(/Aún no hay registros/i)).toBeInTheDocument()
  })

  it('lets the user record an emotion and see it in the journal', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('radio', { name: /Alegría/i }))
    await user.type(
      screen.getByLabelText(/Cuéntanos más/i),
      'Aprobé mi examen',
    )
    await user.click(screen.getByRole('button', { name: /Guardar registro/i }))

    const journal = screen.getByRole('list', { name: /Tus registros/i })
    expect(within(journal).getByText('Alegría')).toBeInTheDocument()
    expect(within(journal).getByText('Aprobé mi examen')).toBeInTheDocument()
    expect(screen.getByText(/1 registro en tu cartilla/i)).toBeInTheDocument()
  })

  it('persists check-ins across remounts', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    await user.click(screen.getByRole('radio', { name: /Calma/i }))
    await user.click(screen.getByRole('button', { name: /Guardar registro/i }))
    unmount()

    render(<App />)
    const journal = screen.getByRole('list', { name: /Tus registros/i })
    expect(within(journal).getByText('Calma')).toBeInTheDocument()
  })

  it('removes a check-in when the delete button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('radio', { name: /Enojo/i }))
    await user.click(screen.getByRole('button', { name: /Guardar registro/i }))
    await user.click(screen.getByRole('button', { name: /Eliminar registro/i }))

    expect(screen.getByText(/Aún no hay registros/i)).toBeInTheDocument()
  })
})
