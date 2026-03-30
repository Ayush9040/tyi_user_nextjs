import dynamic from 'next/dynamic';

const SignInClient = dynamic(() => import('./SignInClient'), {
  ssr: false,
  loading: () => <div></div>,
});

export default function SignInPage() {
  return <SignInClient />;
}
