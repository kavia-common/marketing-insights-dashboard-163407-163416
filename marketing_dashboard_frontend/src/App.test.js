import { render, screen } from '@testing-library/react';
import App from './App';

test('renders demo login when not authenticated', () => {
  localStorage.removeItem('demo_auth_user');
  render(<App />);
  const loginHint = screen.getByText(/Sign in to continue/i);
  expect(loginHint).toBeInTheDocument();
});
