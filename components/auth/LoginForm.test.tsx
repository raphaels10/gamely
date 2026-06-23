import { render, screen, fireEvent } from '@testing-library/react'
import LoginForm from './LoginForm'

describe('LoginForm', () => {
  it('renders the form heading', () => {
    render(<LoginForm />)
    expect(screen.getByText('Log in to Your Account')).toBeInTheDocument()
  })

  it('renders username and password inputs', () => {
    render(<LoginForm />)
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
  })

  it('renders Login button and Sign up link', () => {
    render(<LoginForm />)
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign up' })).toHaveAttribute('href', '/signup')
  })

  it('updates field values on input', () => {
    render(<LoginForm />)
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'john' } })
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'secret' } })
    expect(screen.getByPlaceholderText('Username')).toHaveValue('john')
    expect(screen.getByPlaceholderText('Password')).toHaveValue('secret')
  })

  
  it('calls onSubmit with username and password on submit', () => {
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'john' } })
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'secret' } })
    fireEvent.click(screen.getByRole('button', { name: 'Login' }))
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith({ username: 'john', password: 'secret' })
  })

  it('does not throw when onSubmit is not provided', () => {
    render(<LoginForm />)
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'john' } })
    fireEvent.click(screen.getByRole('button', { name: 'Login' }))
  })
})
