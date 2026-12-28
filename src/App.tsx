/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {DemoSection} from './components/DemoSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {LinksSection} from './components/LinksSection';
import {Navbar} from './components/Navbar';
import {ProblemSection} from './components/ProblemSection';
import {SolutionSection} from './components/SolutionSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-navy-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <DemoSection />
        <LinksSection />
      </main>

      <Footer />
    </div>
  );
}
