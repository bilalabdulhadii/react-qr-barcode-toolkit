import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app name', () => {
  render(<App />);
  const title = screen.getByText(/QR & Barcode Toolkit/i);
  expect(title).toBeInTheDocument();
});
