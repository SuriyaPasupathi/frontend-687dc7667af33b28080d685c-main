import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header with shop name', () => {
  render(<App />);
  const linkElement = screen.getByText(/E-Shop/i);
  expect(linkElement).toBeInTheDocument();
});