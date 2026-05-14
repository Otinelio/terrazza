import { createFileRoute } from '@tanstack/react-router';
import { MenuPage } from '../components/MenuPage';

export const Route = createFileRoute('/menu')({
  component: Menu,
});

function Menu() {
  return <MenuPage scanMode={false} />;
}
