import React, { useState } from 'react';
import { ShoppingCart, CheckCircle, XCircle, PlayCircle, Clock, AlertCircle, Code } from 'lucide-react';

const EjemploTestingAgil = () => {
  const [activeTab, setActiveTab] = useState('app');
  const [cart, setCart] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [isRunningTests, setIsRunningTests] = useState(false);

  // Producto de ejemplo
  const product = {
    id: 1,
    name: 'Laptop HP Pavilion',
    price: 1000,
    stock: 10
  };

  // Función para agregar al carrito
  const addToCart = (quantity) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  // Calcular total
  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  // Calcular items totales
  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  // Simulación de pruebas automatizadas
  const runTests = () => {
    setIsRunningTests(true);
    setTestResults([]);
    
    const tests = [
      {
        name: 'Q1: Prueba Unitaria - addToCart()',
        type: 'unit',
        description: 'Verifica que la función agregue productos correctamente',
        code: 'expect(cart.items.length).toBe(1)',
        duration: 45
      },
      {
        name: 'Q1: Prueba de Integración - API',
        type: 'integration',
        description: 'Valida endpoint POST /api/cart',
        code: 'POST /api/cart {productId: 1, qty: 2}',
        duration: 120
      },
      {
        name: 'Q2: Prueba Funcional - BDD',
        type: 'functional',
        description: 'Given usuario en producto, When agrega al carrito, Then ve confirmación',
        code: 'Scenario: Agregar producto al carrito',
        duration: 200
      },
      {
        name: 'Q3: Prueba Exploratoria',
        type: 'exploratory',
        description: 'Explorar comportamiento con cantidades extremas',
        code: 'Manual: Probar con qty = 0, -1, 1000',
        duration: 150
      },
      {
        name: 'Q4: Prueba de Performance',
        type: 'performance',
        description: '100 usuarios concurrentes agregando productos',
        code: 'JMeter: Avg response time < 500ms',
        duration: 300
      }
    ];

    let delay = 0;
    tests.forEach((test, index) => {
      setTimeout(() => {
        const passed = Math.random() > 0.1; // 90% de éxito
        setTestResults(prev => [...prev, { ...test, passed, status: 'completed' }]);
        
        if (index === tests.length - 1) {
          setIsRunningTests(false);
        }
      }, delay);
      delay += test.duration + 100;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Ejemplo Práctico: Testing Ágil en E-Commerce
          </h1>
          <p className="text-gray-600">
            Sprint: Funcionalidad de Carrito de Compras | Duración: 2 semanas
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('app')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'app'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              📱 Aplicación
            </button>
            <button
              onClick={() => setActiveTab('tests')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'tests'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              🧪 Pruebas Automatizadas
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'metrics'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              📊 Métricas del Sprint
            </button>
          </div>

          <div className="p-6">
            {/* Tab: Aplicación */}
            {activeTab === 'app' && (
              <div className="grid md:grid-cols-2 gap-6">
                {/* Producto */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200">
                  <h3 className="text-xl font-bold mb-4 text-purple-800">
                    🛍️ Producto
                  </h3>
                  <div className="bg-white rounded-lg p-4 mb-4">
                    <h4 className="font-bold text-lg">{product.name}</h4>
                    <p className="text-2xl font-bold text-green-600 my-2">
                      ${product.price}
                    </p>
                    <p className="text-sm text-gray-600">
                      Stock disponible: {product.stock} unidades
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      Cantidad:
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(1)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105"
                      >
                        + Agregar 1
                      </button>
                      <button
                        onClick={() => addToCart(2)}
                        className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105"
                      >
                        + Agregar 2
                      </button>
                    </div>
                    <button
                      onClick={() => setCart([])}
                      className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-all"
                    >
                      🗑️ Vaciar Carrito
                    </button>
                  </div>
                </div>

                {/* Carrito */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-green-800">
                      <ShoppingCart className="inline mr-2" size={24} />
                      Mi Carrito
                    </h3>
                    <span className="bg-green-500 text-white font-bold px-3 py-1 rounded-full">
                      {getTotalItems()} items
                    </span>
                  </div>

                  {cart.length === 0 ? (
                    <div className="bg-white rounded-lg p-8 text-center text-gray-500">
                      <ShoppingCart size={48} className="mx-auto mb-2 opacity-50" />
                      <p>El carrito está vacío</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold">{item.name}</p>
                              <p className="text-sm text-gray-600">
                                Cantidad: {item.quantity}
                              </p>
                            </div>
                            <p className="font-bold text-green-600">
                              ${item.price * item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      <div className="bg-green-600 text-white rounded-lg p-4 mt-4">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold">Total:</span>
                          <span className="text-2xl font-bold">
                            ${getTotal()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Pruebas */}
            {activeTab === 'tests' && (
              <div>
                <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-bold text-blue-800 mb-2">
                    Pipeline CI/CD de Pruebas
                  </h3>
                  <p className="text-sm text-blue-700">
                    Las pruebas se ejecutan automáticamente en cada commit. 
                    Cubre los 4 cuadrantes del testing ágil.
                  </p>
                </div>

                <button
                  onClick={runTests}
                  disabled={isRunningTests}
                  className={`mb-6 w-full font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 ${
                    isRunningTests
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-500 hover:bg-green-600 text-white transform hover:scale-105'
                  }`}
                >
                  <PlayCircle size={20} />
                  {isRunningTests ? 'Ejecutando Pruebas...' : 'Ejecutar Suite de Pruebas'}
                </button>

                <div className="space-y-3">
                  {testResults.map((test, index) => (
                    <div
                      key={index}
                      className={`border-2 rounded-lg p-4 transition-all ${
                        test.passed
                          ? 'bg-green-50 border-green-300'
                          : 'bg-red-50 border-red-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {test.passed ? (
                          <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                        ) : (
                          <XCircle className="text-red-600 flex-shrink-0" size={24} />
                        )}
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-gray-800">{test.name}</h4>
                            <span className="flex items-center gap-1 text-sm text-gray-600">
                              <Clock size={14} />
                              {test.duration}ms
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-2">{test.description}</p>
                          <div className="bg-gray-800 text-green-400 rounded p-2 text-xs font-mono">
                            <Code size={12} className="inline mr-1" />
                            {test.code}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {testResults.length > 0 && !isRunningTests && (
                  <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-6">
                    <h3 className="font-bold text-lg mb-2">Resumen de Ejecución</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold">
                          {testResults.filter(t => t.passed).length}
                        </p>
                        <p className="text-sm opacity-90">Pasadas</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold">
                          {testResults.filter(t => !t.passed).length}
                        </p>
                        <p className="text-sm opacity-90">Fallidas</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold">
                          {Math.round((testResults.filter(t => t.passed).length / testResults.length) * 100)}%
                        </p>
                        <p className="text-sm opacity-90">Éxito</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Métricas */}
            {activeTab === 'metrics' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Métricas de Calidad */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-2 border-blue-200">
                    <h3 className="font-bold text-xl mb-4 text-blue-800">
                      📊 Métricas de Calidad
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-semibold">Cobertura de Código</span>
                          <span className="font-bold text-green-600">85%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                        </div>
                      </div>
                      
                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-semibold">Automatización</span>
                          <span className="font-bold text-blue-600">75%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Defectos Encontrados</span>
                          <span className="font-bold">8</span>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Defectos en Producción</span>
                          <span className="font-bold text-green-600">0 ✓</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Métricas de Performance */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-2 border-purple-200">
                    <h3 className="font-bold text-xl mb-4 text-purple-800">
                      ⚡ Métricas de Performance
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Tiempo de Respuesta</span>
                          <span className="font-bold text-green-600">250ms ✓</span>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Tiempo de Feedback CI/CD</span>
                          <span className="font-bold">&lt; 30 min</span>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Usuarios Concurrentes</span>
                          <span className="font-bold">100</span>
                        </div>
                      </div>

                      <div className="bg-white rounded p-3">
                        <div className="flex justify-between">
                          <span className="text-sm font-semibold">Tasa de Error</span>
                          <span className="font-bold text-green-600">0% ✓</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resultados del Sprint */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4">✅ Resultados del Sprint</h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">8</p>
                      <p className="text-sm opacity-90">Defectos Detectados</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">0</p>
                      <p className="text-sm opacity-90">Escapados a Producción</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">85%</p>
                      <p className="text-sm opacity-90">Cobertura de Código</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">9/10</p>
                      <p className="text-sm opacity-90">Satisfacción Cliente</p>
                    </div>
                  </div>
                </div>

                {/* Acciones de Mejora */}
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4 text-yellow-800 flex items-center gap-2">
                    <AlertCircle />
                    Acciones de Mejora Identificadas
                  </h3>
                  <ul className="space-y-2 text-yellow-800">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">→</span>
                      <span>Implementar ejecución paralela de pruebas E2E para reducir tiempo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">→</span>
                      <span>Incrementar pruebas de accesibilidad (WCAG 2.1)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">→</span>
                      <span>Crear suite de smoke tests para despliegues rápidos</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg p-6">
          <h3 className="font-bold text-lg mb-2">💡 Este ejemplo demuestra:</h3>
          <ul className="grid md:grid-cols-2 gap-2 text-sm">
            <li>✓ Los 4 cuadrantes de testing ágil (Q1-Q4)</li>
            <li>✓ Automatización de pruebas continuas</li>
            <li>✓ Integración CI/CD</li>
            <li>✓ Métricas de calidad medibles</li>
            <li>✓ Feedback rápido al equipo</li>
            <li>✓ Plan de mejoramiento continuo</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EjemploTestingAgil;