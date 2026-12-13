import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the dental clinic homepage', () => {
  render(<App />);
  expect(screen.getByText(/Your Smile/i)).toBeInTheDocument();
});
