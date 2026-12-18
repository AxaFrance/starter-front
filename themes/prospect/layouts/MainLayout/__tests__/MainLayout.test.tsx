import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router';
import { errorRoute } from 'pages/ErrorPage/route';
import { homeRoute } from 'pages/Home/route';
import { notFoundRoute } from 'pages/NotFound/route';
import { vi } from 'vitest';

vi.mock('@axa-fr/canopee-react/prospect', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@axa-fr/canopee-react/prospect')>();

  return {
    ...actual,
    DebugGrid: () => null,
  };
});

import { MainLayout } from '../';

describe('MainLayout', () => {
  it('renders app name and header actions', () => {
    render(
      <MemoryRouter>
        <MainLayout title="Test Title" />
      </MemoryRouter>,
    );

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mon action' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Ouvrir le menu' }).length).toBeGreaterThan(0);
  });

  it('navigates between the home, not found and error pages using the header tabs', async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter([
      {
        element: <MainLayout title="Test Title" />,
        children: [homeRoute, errorRoute, notFoundRoute],
      },
    ]);
    render(<RouterProvider router={router} />);

    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { name: 'Home' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Not Found Page' }));
    expect(await main.findByText('Page introuvable')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Error Page' }));
    expect(await main.findByText('Erreur technique')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Home' }));
    expect(await main.findByRole('heading', { name: 'Home' })).toBeInTheDocument();
  });
});
