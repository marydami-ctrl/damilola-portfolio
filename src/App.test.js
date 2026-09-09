import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio experience section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
  expect(screen.getByText('Radius')).toBeInTheDocument();
});
