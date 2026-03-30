import dynamic from 'next/dynamic';

const SignInClient = dynamic(() => import('./SignInClient'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function SignInPage() {
  return <SignInClient />;
}
