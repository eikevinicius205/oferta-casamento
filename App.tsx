import React from 'react';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Modules from './components/Modules';
import Pricing from './components/Pricing';
import Bio from './components/Bio';
import FAQ from './components/FAQ';
import Summary from './components/Summary';
import StickyCTA from './components/StickyCTA';
import PurchaseNotification from './components/PurchaseNotification';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-pink-200 selection:text-pink-900">
      
      {/* Top Banner */}
      <div className="bg-gray-900 text-white text-center py-2 text-xs md:text-sm font-medium tracking-wide">
        🎉 ÚLTIMAS HORAS COM 91% DE DESCONTO
      </div>

      <Hero />
      <ProblemSolution />
      <Modules />
      <Pricing />
      <Summary />
      <Bio />
      <FAQ />

      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <div className="container mx-auto px-4">
          <p className="mb-4">&copy; {new Date().getFullYear()} Casamento Econômico. Todos os direitos reservados.</p>
          <p className="text-xs max-w-xl mx-auto opacity-50">
            Os resultados podem variar de pessoa para pessoa. Este produto não garante a obtenção de resultados. Qualquer referência ao desempenho de uma estratégia não deve ser interpretada como uma garantia de resultados.
          </p>
        </div>
      </footer>

      <StickyCTA />
      <PurchaseNotification />
    </div>
  );
}

export default App;