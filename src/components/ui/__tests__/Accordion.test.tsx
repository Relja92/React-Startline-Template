import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Accordion } from '../Accordion'

const items = [
  { title: 'Question 1', content: 'Answer 1' },
  { title: 'Question 2', content: 'Answer 2' },
  { title: 'Question 3', content: 'Answer 3' },
]

describe('Accordion', () => {
  it('renders all item titles', () => {
    render(<Accordion items={items} />)
    expect(screen.getByText('Question 1')).toBeInTheDocument()
    expect(screen.getByText('Question 2')).toBeInTheDocument()
    expect(screen.getByText('Question 3')).toBeInTheDocument()
  })

  it('content is hidden by default (maxHeight 0)', () => {
    render(<Accordion items={items} />)
    const answer = screen.getByText('Answer 1')
    // Content exists in DOM but is hidden via maxHeight: 0px
    expect(answer.parentElement).toHaveStyle({ maxHeight: '0px' })
  })

  it('expands when title is clicked', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    await user.click(screen.getByText('Question 1'))
    const answer = screen.getByText('Answer 1')
    expect(answer.parentElement).toHaveStyle({ maxHeight: '300px' })
  })

  it('collapses other items in single mode (default)', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    // Open first
    await user.click(screen.getByText('Question 1'))
    expect(screen.getByText('Answer 1').parentElement).toHaveStyle({ maxHeight: '300px' })

    // Open second — first should close
    await user.click(screen.getByText('Question 2'))
    expect(screen.getByText('Answer 1').parentElement).toHaveStyle({ maxHeight: '0px' })
    expect(screen.getByText('Answer 2').parentElement).toHaveStyle({ maxHeight: '300px' })
  })

  it('keeps multiple items open when multiple=true', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} multiple />)

    await user.click(screen.getByText('Question 1'))
    await user.click(screen.getByText('Question 2'))

    expect(screen.getByText('Answer 1').parentElement).toHaveStyle({ maxHeight: '300px' })
    expect(screen.getByText('Answer 2').parentElement).toHaveStyle({ maxHeight: '300px' })
  })
})
