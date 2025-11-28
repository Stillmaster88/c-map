import React, { useState, useEffect } from 'react';
import ConceptMapGraph from './components/ConceptMapGraph';
import { conceptMapData } from './data';
import { BookOpen, Share2, ZoomIn, Info } from 'lucide-react';

const App: React.FC = () => {
  const [dimensions, setDimensions] = useState({ 
    width: window.innerWidth, 
    height: window.innerHeight 
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Adjust graph size based on layout (subtracting header/sidebar space roughly)
  const graphWidth = dimensions.width > 1024 ? dimensions.width - 350 : dimensions.width;
  const graphHeight = dimensions.width > 1024 ? dimensions.height : dimensions.height - 200;

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-100 overflow-hidden">
      
      {/* Sidebar / Info Panel */}
      <aside className="w-full lg:w-[350px] bg-white border-r border-slate-200 flex flex-col shadow-lg z-10 shrink-0 h-[200px] lg:h-auto overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4 text-red-700">
            <BookOpen className="w-6 h-6" />
            <h1 className="text-xl font-bold leading-tight">Mapa Conceptual Académico</h1>
          </div>
          
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Tema de Investigación</h2>
          <p className="text-slate-800 font-medium mb-4 leading-relaxed">
            Justicia constitucional y misión eclesial: aportes de la Iglesia Católica para la construcción de una paz sostenible en Colombia.
          </p>

          <div className="space-y-4 hidden lg:block">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="text-blue-800 font-semibold mb-1 flex items-center gap-2">
                <Info className="w-4 h-4" /> Instrucciones
              </h3>
              <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                <li>Arrastra los nodos para reorganizar.</li>
                <li>Usa la rueda del mouse para hacer zoom.</li>
                <li>Pasa el mouse para ver detalles.</li>
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-sm font-semibold text-slate-500 mb-2">Leyenda</h3>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-600 border border-white shadow-sm"></div>
                <span className="text-sm text-slate-600">Idea Central (Tesis)</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-blue-700 border border-white shadow-sm"></div>
                <span className="text-sm text-slate-600">Ejes Temáticos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white border-2 border-blue-700 shadow-sm"></div>
                <span className="text-sm text-slate-600">Subtemas / Conceptos</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-100 hidden lg:block">
          <button className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
            <Share2 className="w-4 h-4" /> Exportar Vista
          </button>
        </div>
      </aside>

      {/* Main Graph Area */}
      <main className="flex-1 relative bg-slate-50">
        <ConceptMapGraph 
          data={conceptMapData} 
          width={graphWidth} 
          height={graphHeight} 
        />
        
        {/* Mobile Floating Legend Toggle (Visual only for simplicity) */}
        <div className="absolute top-4 right-4 lg:hidden">
          <button className="p-2 bg-white rounded-full shadow-md border border-slate-200">
            <ZoomIn className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;