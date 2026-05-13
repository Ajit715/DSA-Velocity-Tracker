import { useEffect, useState } from 'react';
import { Activity, Plus, CheckCircle, Database, Server, Terminal, Flame } from 'lucide-react';

function App() {
  const [problems, setProblems] = useState([]);
  const [status, setStatus] = useState("Connecting...");
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProblems = () => {
    fetch('http://localhost:8080/api/problems')
      .then(res => res.json())
      .then(data => {
        setProblems(data);
        setStatus("Online");
      })
      .catch(err => setStatus("Backend Offline 😴"));
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsSubmitting(true);
    
    fetch('http://localhost:8080/api/problems', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, difficulty })
    })
      .then(res => res.json())
      .then(() => {
        setTitle('');
        fetchProblems();
      })
      .finally(() => setIsSubmitting(false));
  };

  // Generate 7-day velocity data
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const days = getLast7Days();
  const countsByDay = days.reduce((acc, day) => {
    acc[day] = problems.filter(p => p.dateSolved === day).length;
    return acc;
  }, {});

  const maxCount = Math.max(...Object.values(countsByDay), 1); // Avoid div by 0

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="flex items-center gap-3 text-blue-500 font-bold text-xl mb-10">
          <Flame className="w-8 h-8 text-orange-500" />
          <span>DSA Velocity</span>
        </div>
        
        <nav className="flex-1 space-y-4">
          <a href="#" className="flex items-center gap-3 text-slate-300 hover:text-white bg-slate-800/50 px-4 py-3 rounded-lg border border-slate-700">
            <Activity className="w-5 h-5 text-blue-400" />
            Dashboard
          </a>
        </nav>

        <div className="mt-auto space-y-3 pt-6 border-t border-slate-800 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${status === 'Online' ? 'bg-green-500' : 'bg-red-500'}`}></div>
            System Status: {status}
          </div>
          <div className="flex items-center gap-2"><Database className="w-4 h-4" /> PostgreSQL Connected</div>
          <div className="flex items-center gap-2"><Server className="w-4 h-4" /> Spring Boot backend</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-black text-white tracking-tight">Welcome back! 🚀</h1>
          <p className="text-slate-400 mt-2 text-lg">You've conquered <span className="text-blue-400 font-bold">{problems.length}</span> problems so far.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Form + Chart) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Log Problem Form */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-6 h-6 text-emerald-400" />
                <h2 className="text-xl font-bold">Log New Problem</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Problem Title</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Two Sum" 
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Difficulty</label>
                  <select 
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors appearance-none"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting || !title.trim()}
                  className="mt-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Logging...' : <><Plus className="w-5 h-5" /> Log Problem</>}
                </button>
              </form>
            </div>

            {/* Velocity Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Activity className="w-6 h-6 text-blue-400" />
                7-Day Velocity
              </h2>
              
              <div className="flex items-end justify-between h-48 gap-2 pt-4">
                {days.map(day => {
                  const count = countsByDay[day];
                  const heightPercent = (count / maxCount) * 100;
                  const dateObj = new Date(day);
                  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                  
                  return (
                    <div key={day} className="flex flex-col items-center flex-1 group">
                      <div className="w-full relative flex justify-center h-full items-end">
                        <div 
                          className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 relative ${count > 0 ? 'bg-gradient-to-t from-blue-600 to-blue-400 group-hover:from-blue-500 group-hover:to-blue-300' : 'bg-slate-800'}`}
                          style={{ height: `${Math.max(heightPercent, 5)}%` }}
                        >
                          {count > 0 && (
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                              {count} solved
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-slate-500 mt-3 font-medium uppercase tracking-wider">{dayName}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column (History) */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col max-h-[80vh]">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3 shrink-0">
              <CheckCircle className="w-6 h-6 text-purple-400" />
              Recent History
            </h2>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
              {problems.length === 0 ? (
                <div className="text-center text-slate-500 py-10">
                  No problems solved yet. Time to grind!
                </div>
              ) : (
                problems.map(p => (
                  <div key={p.id} className="bg-slate-950 border border-slate-800/50 p-4 rounded-2xl flex items-center justify-between group hover:border-slate-700 transition-colors">
                    <div>
                      <h3 className="font-semibold text-slate-200 group-hover:text-white transition-colors">{p.title}</h3>
                      <span className="text-xs font-mono text-slate-500">{p.dateSolved}</span>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full 
                      ${p.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                        p.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 
                        'bg-red-500/10 text-red-400 border border-red-500/20'}`}
                    >
                      {p.difficulty}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;