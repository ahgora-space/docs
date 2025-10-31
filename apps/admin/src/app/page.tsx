'use client';

import { Button } from '@ahgora/ui';

export default function AdminHome() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>
        <p className="text-lg mb-8 text-gray-600">Welcome to the ahgora.space admin panel</p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary">Dashboard</Button>
          <Button variant="secondary">Settings</Button>
          <Button variant="outline">Reports</Button>
        </div>
      </div>
    </main>
  );
}
