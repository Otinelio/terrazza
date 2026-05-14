import { createFileRoute } from '@tanstack/react-router';
import { MenuPage } from '../components/MenuPage';

export const Route = createFileRoute('/menu/scan')({
  component: MenuScan,
});

function MenuScan() {
  return <MenuPage scanMode={true} />;
}
