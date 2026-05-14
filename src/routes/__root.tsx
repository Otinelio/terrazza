import { createRootRouteWithContext, Outlet, useRouter } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SiteNav } from '../components/SiteNav';
import { SiteFooter } from '../components/SiteFooter';

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const queryClient = Route.useRouteContext().queryClient;

  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <main className="md:pt-[68px] min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#120C08] text-center px-4">
      <h1 className="font-display text-7xl text-[#C9A55A] mb-4">404</h1>
      <p className="font-display italic text-[#F2EAD8] text-3xl mb-8">Page introuvable</p>
      <button 
        onClick={() => window.history.back()}
        className="border border-[#C9A55A] text-[#C9A55A] px-6 py-2 rounded-sm font-sans text-sm uppercase tracking-wider hover:bg-[rgba(201,165,90,0.1)] transition-colors"
      >
        Retour
      </button>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#120C08] text-center px-4">
      <h1 className="font-display text-5xl text-[#A63D1F] mb-4">Erreur</h1>
      <p className="font-sans text-[#9C8E7A] max-w-md mb-8">{error.message}</p>
      <button 
        onClick={() => {
          router.invalidate().then(() => {
            reset();
          });
        }}
        className="bg-[#C9A55A] text-[#120C08] px-6 py-2 rounded-sm font-sans font-bold text-sm hover:opacity-90 transition-opacity"
      >
        Réessayer
      </button>
    </div>
  );
}
