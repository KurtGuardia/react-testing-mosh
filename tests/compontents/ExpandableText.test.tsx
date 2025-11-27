import { render, screen } from '@testing-library/react'
import ExpandableText from '../../src/components/ExpandableText'
import userEvent from '@testing-library/user-event'

describe('ExpandableText', () => {
  const limit = 255
  const longText = 'k'.repeat(limit + 1)
  const truncatedText = longText.substring(0, 255) + '...'

  it('should render the complete text if it is under 255 characters', () => {
    const shortText: string = 'Hola Mundo'
    render(<ExpandableText text={shortText} />)

    const article = screen.getByRole('article')
    expect(article).toHaveTextContent(shortText)
  })

  it('should render the text truncated if it is over 255 characters', () => {
    render(<ExpandableText text={longText} />)

    expect(
      screen.getByText(truncatedText),
    ).toBeInTheDocument()
    const button = screen.getByRole('button')
    expect(button).toHaveTextContent(/more/i)
  })

  it('should expand text if user clicks the button', async () => {
    render(<ExpandableText text={longText} />)

    const article = screen.getByRole('article')
    const button = screen.getByRole('button')
    const user = userEvent.setup()
    await user.click(button)

    expect(article).toHaveTextContent(longText)
    expect(button).toHaveTextContent(/less/i)
  })

  it('should collapse the text if user clicks the button', async () => {
    render(<ExpandableText text={longText} />)
    const article = screen.getByRole('article')
    const showMoreButton = screen.getByRole('button', {
      name: /more/i,
    })
    const user = userEvent.setup()
    await user.click(showMoreButton)

    const showLessButton = screen.getByRole('button', {
      name: /less/i,
    })
    await user.click(showLessButton)

    expect(article).toHaveTextContent(truncatedText)
    expect(showLessButton).toHaveTextContent(/more/i)
  })
})
