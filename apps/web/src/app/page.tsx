'use client';

import { Button } from '@ahgora/ui';

export default function Home() {
  const handleClick = () => {
    console.log('Button clicked!');
    alert('Hello from ahgora.space!');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Welcome to ahgora.space</h1>
        <p className="text-lg mb-8 text-gray-600">
          A modern monorepo with Turborepo, Next.js, and TypeScript
        </p>
        <Button variant="primary" size="lg" onClick={handleClick}>
          Click me
        </Button>
      </div>
    </main>
  );
}
