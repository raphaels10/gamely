import { render, screen, fireEvent } from '@testing-library/react'
import SignUpForm from './SignUpForm'

describe('SignUpForm', () => {
  it('renders the form heading', () => {
    render(<SignUpForm />)
    expect(screen.getByText('Create an Account')).toBeInTheDocument()
  })

  it('renders all four input fields', () => {
    render(<SignUpForm />)
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Confirm Password')).toBeInTheDocument()
  })

  it('renders the Sign up button', () => {
    render(<SignUpForm />)
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument()
  })

  it('updates all field values on input', () => {
    render(<SignUpForm />)
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'jane' } })
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'jane@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'pass123' } })
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), { target: { value: 'pass123' } })
    expect(screen.getByPlaceholderText('Username')).toHaveValue('jane')
    expect(screen.getByPlaceholderText('Email')).toHaveValue('jane@example.com')
    expect(screen.getByPlaceholderText('Password')).toHaveValue('pass123')
    expect(screen.getByPlaceholderText('Confirm Password')).toHaveValue('pass123')
  })

  it('calls onSubmit with all field values on submit', () => {
    const onSubmit = vi.fn()
    render(<SignUpForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByPlaceholderText('Username'), { target: { value: 'jane' } })
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'jane@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'pass123' } })
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), { target: { value: 'pass123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }))
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith({
      username: 'jane',
      email: 'jane@example.com',
      password: 'pass123',
      confirmPassword: 'pass123',
    })
  })

  it('does not throw when onSubmit is not provided', () => {
    render(<SignUpForm />)
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }))
  })
})
