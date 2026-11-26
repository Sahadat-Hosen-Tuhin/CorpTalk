import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AuthHeader from './AuthHeader.jsx';

function AuthLayout() {
  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#fffaf3] text-[#3d3d3d]"
      style={{
        '--bg': '#ffffff',
        '--bg-subtle': '#fffaf3',
        '--surface': '#f2f2f2',
        '--border': '#e9e7e3',
        '--text': '#3d3d3d',
        '--text-muted': '#707176',
        '--heading': '#292a2d',
        '--brand-primary-soft': '#fff4e5',
        '--brand-primary-text': '#b85808',
        '--on-primary': '#27231d',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl" />
        <div className="absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-brand-200/20 blur-3xl" />
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4500,
          style: {
            maxWidth: 'min(420px, calc(100vw - 32px))',
            border: '1px solid #e9e7e3',
            borderRadius: '14px',
            padding: '12px 16px',
            color: '#292a2d',
            background: '#ffffff',
            boxShadow: '0 14px 40px rgb(41 42 45 / 12%)',
            fontSize: '14px',
          },
          error: {
            iconTheme: { primary: '#d9363e', secondary: '#ffffff' },
          },
        }}
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 sm:px-8">
        <AuthHeader />
        <main className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <Outlet />
        </main>
        <footer className="border-t border-border py-5 text-center text-xs text-text-muted">
          Secure communication for your team
        </footer>
      </div>
    </div>
  );
}

export default AuthLayout;
