'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Editor from '@/components/Editor';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="gradient-blob gradient-blob-1" />
        <div className="gradient-blob gradient-blob-2" />
        <div className="gradient-blob gradient-blob-3" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Header />
        <Hero />
        <Editor />

        {/* Footer spacer */}
        <div className="h-32" />
      </div>
    </main>
  );
}
