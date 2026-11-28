import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Propeller logo and Dirtmate link', () => {
  render(<App />);

  expect(screen.getByRole('img', { name: 'Propeller Aero' })).toHaveAttribute(
    'src',
    'https://cdn-ikponof.nitrocdn.com/vGqfYAGlOLDkYkJqZhYIYKEsibdbZnkc/assets/images/optimized/rev-f684a87/www.propelleraero.com/wp-content/uploads/2023/05/footer-logo.svg'
  );
  expect(screen.getByRole('link', { name: /learn react/i })).toHaveAttribute(
    'href',
    'https://www.propelleraero.com/dirtmate/'
  );
});
