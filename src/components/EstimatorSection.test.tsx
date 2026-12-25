import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { EstimatorSection } from './EstimatorSection'

describe('EstimatorSection', () => {
  it('updates recommended plan and WhatsApp link when user picks commercial hospitality & termites', async () => {
    const user = userEvent.setup()
    const onCopySuccess = vi.fn()

    render(<EstimatorSection onCopySuccess={onCopySuccess} />)

    expect(screen.getByText('Targeted Residential IPM Visit')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Restaurant / Hotel / Clinic' }))
    await user.click(screen.getByRole('button', { name: 'Termites' }))
    await user.click(screen.getByRole('button', { name: '24/7 Urgent Response' }))

    expect(screen.getByText('Commercial Hospitality IPM Program')).toBeInTheDocument()
    const waLink = screen.getByRole('link', { name: /Send Brief via WhatsApp/i })
    expect(waLink).toHaveAttribute('href', expect.stringContaining('Termites'))
    expect(waLink).toHaveAttribute('href', expect.stringContaining('24%2F7'))
  })
})
