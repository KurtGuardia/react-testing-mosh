import { render, screen } from '@testing-library/react'
import UserAccount from '../../src/components/UserAccount'
import { User } from '../../src/entities'

describe('UserAccount', () => {
  it('should render the user name when name is provided', () => {
    const user: User = { id: 1, name: 'Kurt' }
    render(<UserAccount user={user} />)

    expect(screen.getByText(user.name)).toBeInTheDocument()
  })

  it('should render the Edit button when user is admin', () => {
    const user: User = {
      id: 1,
      name: 'Kurt',
      isAdmin: true,
    }
    render(<UserAccount user={user} />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveTextContent(/edit/i)
  })

  it('should not render the Edit button when user is not admin', () => {
    const user: User = {
      id: 1,
      name: 'Kurt',
      isAdmin: false,
    }
    render(<UserAccount user={user} />)

    const button = screen.queryByRole('button')
    expect(button).not.toBeInTheDocument()
  })
})
