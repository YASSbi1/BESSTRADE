import { TrendingUp, BookOpen, ShieldCheck, Users, ArrowRight, CheckCircle2, Menu, X, PlayCircle, BarChart3, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// --- Types ---
type Page = 'home' | 'strategies' | 'education' | 'about';

interface Strategy {
  id: string;
  title: string;
  type: 'Scalping' | 'Swing' | 'Day Trading';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  winRate: string;
  description: string;
  rules: string[];
}

// --- Constants ---
const STRATEGIES: Strategy[] = [
  {
    id: '1',
    title: 'The 15-Min Breakout',
    type: 'Day Trading',
    difficulty: 'Beginner',
    winRate: '68%',
    description: 'A simple rule-based strategy focusing on the first 15 minutes of the New York session.',
    rules: [
      'Identify the high/low of the first 15-min candle.',
      'Wait for a 5-min candle close above/below the range.',
      'Set Stop Loss at the midpoint of the range.',
      'Take Profit at 1.5x the risk.'
    ]
  },
  {
    id: '2',
    title: 'EMA Trend Follower',
    type: 'Swing',
    difficulty: 'Intermediate',
    winRate: '62%',
    description: 'Catch long-term trends using the 20 and 50 Exponential Moving Averages.',
    rules: [
      'Wait for 20 EMA to cross above 50 EMA on the 4H chart.',
      'Look for a pullback to the 20 EMA.',
      'Enter on a bullish engulfing candle.',
      'Trail stop loss below the 50 EMA.'
    ]
  },
  {
    id: '3',
    title: 'Liquidity Grab Scalp',
    type: 'Scalping',
    difficulty: 'Advanced',
    winRate: '71%',
    description: 'High-frequency strategy targeting stop-loss clusters in volatile markets.',
    rules: [
      'Mark previous day high/low.',
      'Wait for a rapid sweep of these levels.',
      'Look for a Market Structure Shift (MSS) on 1-min chart.',
      'Enter on the return to the Fair Value Gap (FVG).'
    ]
  }
];

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <TrendingUp className="h-8 w-8 text-emerald-500" />
            <span className="ml-2 text-xl font-bold tracking-tighter text-white">BISSTRADE</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {(['home', 'strategies', 'education', 'about'] as Page[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setPage(item)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-emerald-900/20">
                Get Started
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {(['home', 'strategies', 'education', 'about'] as Page[]).map((item) => (
                <button
                  key={item}
                  onClick={() => { setPage(item); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
              <button className="w-full mt-4 bg-emerald-600 text-white px-5 py-3 rounded-xl font-semibold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6">
          <Zap className="w-3 h-3 mr-1" /> New: 2026 Q2 Strategies Released
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Learn Profitable <br />
          <span className="gradient-text">Trading Strategies</span> in 30 Days
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Step-by-step systems used by disciplined traders. No indicator overload. 
          Just pure, rule-based price action that works.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onCtaClick}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-emerald-900/40 flex items-center justify-center"
          >
            Get Strategy Now <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center">
            <PlayCircle className="mr-2 w-5 h-5" /> Watch Demo
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-16 relative"
      >
        <div className="glass rounded-2xl p-4 md:p-8 shadow-2xl border-white/10 max-w-4xl mx-auto overflow-hidden">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="text-xs font-mono text-slate-500">BTC/USDT - 1H Chart</div>
          </div>
          <div className="h-64 md:h-96 flex items-end space-x-2">
            {[40, 60, 45, 80, 55, 90, 70, 100, 85, 110, 95, 120, 105, 130, 115, 140, 125, 150].map((h, i) => (
              <div 
                key={i} 
                className={`flex-1 rounded-t ${i % 3 === 0 ? 'bg-red-500/40' : 'bg-emerald-500/40'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        {/* Floating stats */}
        <div className="absolute -bottom-6 -right-4 md:right-10 glass p-4 rounded-xl shadow-xl border-emerald-500/20 hidden sm:block">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500/20 p-2 rounded-lg">
              <BarChart3 className="text-emerald-400 w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Avg. Monthly Return</div>
              <div className="text-lg font-bold text-emerald-400">+12.4%</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="py-20 bg-slate-900/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-1">1,000+</div>
          <div className="text-sm text-slate-400">Active Traders</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-1">15+</div>
          <div className="text-sm text-slate-400">Proven Strategies</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-1">94%</div>
          <div className="text-sm text-slate-400">Satisfaction Rate</div>
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
          <div className="text-sm text-slate-400">Community Support</div>
        </div>
      </div>
      
      <div className="mt-20 grid md:grid-cols-3 gap-8">
        {[
          { name: "Alex R.", role: "Forex Trader", text: "Bisstrade changed my approach. I stopped guessing and started following rules. Consistency is finally here." },
          { name: "Sarah K.", role: "Crypto Scalper", text: "The 15-min breakout strategy is a game changer. I spend less time at the charts and make more profit." },
          { name: "Marcus T.", role: "Beginner", text: "I was lost in indicators. This platform taught me how to read price action simply. Highly recommended!" }
        ].map((t, i) => (
          <div key={i} className="glass p-6 rounded-2xl border-white/5">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                {t.name[0]}
              </div>
              <div className="ml-3">
                <div className="text-sm font-bold text-white">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
            <p className="text-slate-400 italic">"{t.text}"</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const OfferBreakdown = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How Bisstrade Works</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Our 3-step system is designed to take you from confused to confident in the shortest time possible.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="text-emerald-400 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">1. Learn the Rules</h3>
          <p className="text-slate-400">Access our library of backtested strategies. Each one comes with clear entry and exit rules.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Users className="text-cyan-400 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">2. Join the Community</h3>
          <p className="text-slate-400">Share your setups and get feedback from experienced traders in our private Discord.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="text-purple-400 w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">3. Master Risk</h3>
          <p className="text-slate-400">Use our proprietary risk management tools to ensure your capital is always protected.</p>
        </div>
      </div>
    </div>
  </section>
);

const LeadMagnet = () => (
  <section className="py-20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass rounded-3xl p-8 md:p-12 border-emerald-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] -z-10" />
        <div className="md:flex items-center justify-between">
          <div className="md:max-w-lg">
            <h2 className="text-3xl font-bold text-white mb-4">Free PDF: 3 Profitable Strategies for 2026</h2>
            <p className="text-slate-400 mb-8">Get our most successful strategies delivered to your inbox. Start trading with an edge today.</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-emerald-500 focus:outline-none text-white"
              />
              <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all">
                Send Me the PDF
              </button>
            </form>
            <p className="text-xs text-slate-500 mt-4">Join 5,400+ traders. No spam, ever.</p>
          </div>
          <div className="hidden md:block">
            <div className="w-48 h-64 bg-slate-800 rounded-lg shadow-2xl border border-white/10 transform rotate-6 flex flex-col p-4">
              <div className="w-full h-32 bg-emerald-500/20 rounded mb-4" />
              <div className="space-y-2">
                <div className="h-2 w-full bg-slate-700 rounded" />
                <div className="h-2 w-3/4 bg-slate-700 rounded" />
                <div className="h-2 w-1/2 bg-slate-700 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section className="py-24 bg-slate-900/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
        <p className="text-slate-400">Choose the plan that fits your trading journey.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="glass p-8 rounded-3xl border-white/5">
          <h3 className="text-xl font-bold text-white mb-2">Free Starter</h3>
          <div className="text-4xl font-bold text-white mb-6">$0 <span className="text-lg font-normal text-slate-500">/ forever</span></div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> 3 Basic Strategies</li>
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> Weekly Market Analysis</li>
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> Public Discord Access</li>
            <li className="flex items-center text-slate-400 opacity-50"><X className="w-5 h-5 text-red-500 mr-2" /> Premium Signals</li>
          </ul>
          <button className="w-full py-3 glass hover:bg-white/10 text-white rounded-xl font-bold transition-all">
            Start for Free
          </button>
        </div>

        <div className="glass p-8 rounded-3xl border-emerald-500/30 relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
          <h3 className="text-xl font-bold text-white mb-2">Pro Trader</h3>
          <div className="text-4xl font-bold text-white mb-6">$49 <span className="text-lg font-normal text-slate-500">/ month</span></div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> All 15+ Strategies</li>
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> Daily Live Signals</li>
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> Private Inner Circle Discord</li>
            <li className="flex items-center text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-2" /> Risk Calculator Pro</li>
          </ul>
          <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-900/40">
            Go Pro Now
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-8 w-8 text-emerald-500" />
            <span className="ml-2 text-xl font-bold tracking-tighter text-white">BISSTRADE</span>
          </div>
          <p className="text-slate-400 max-w-sm">
            Empowering traders with rule-based strategies and a supportive community. 
            Trade with confidence, not emotions.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Strategies</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Education</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">About</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Risk Disclosure</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 Bisstrade. All rights reserved. Trading involves significant risk.</p>
      </div>
    </div>
  </footer>
);

// --- Page Views ---

const StrategiesPage = () => (
  <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 className="text-4xl font-bold text-white mb-8">Trading Strategies</h1>
    <div className="grid md:grid-cols-3 gap-8">
      {STRATEGIES.map((s) => (
        <div key={s.id} className="glass p-6 rounded-2xl border-white/5 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded">{s.type}</span>
            <span className="text-xs text-slate-500">Win Rate: <span className="text-emerald-400">{s.winRate}</span></span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
          <p className="text-slate-400 text-sm mb-4 flex-grow">{s.description}</p>
          <div className="mb-6">
            <div className="text-xs font-bold text-slate-500 uppercase mb-2">Core Rules:</div>
            <ul className="space-y-2">
              {s.rules.map((rule, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start">
                  <span className="text-emerald-500 mr-2">•</span> {rule}
                </li>
              ))}
            </ul>
          </div>
          <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-bold transition-all">
            View Full Guide
          </button>
        </div>
      ))}
    </div>
  </div>
);

const EducationPage = () => (
  <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 className="text-4xl font-bold text-white mb-8">Education & Guides</h1>
    <div className="grid md:grid-cols-2 gap-8">
      {[
        { title: "Forex for Beginners", desc: "Everything you need to know to start trading currencies.", category: "Guide" },
        { title: "Risk Management 101", desc: "How to protect your capital and stay in the game.", category: "Essentials" },
        { title: "Psychology of Trading", desc: "Master your emotions and trade like a machine.", category: "Mindset" },
        { title: "Technical Analysis Basics", desc: "Understanding charts, trends, and patterns.", category: "Technical" }
      ].map((item, i) => (
        <div key={i} className="glass p-8 rounded-2xl border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer group">
          <span className="text-xs font-bold text-emerald-400 uppercase mb-2 block">{item.category}</span>
          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{item.title}</h3>
          <p className="text-slate-400 mb-4">{item.desc}</p>
          <div className="flex items-center text-emerald-400 text-sm font-bold">
            Read More <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AboutPage = () => (
  <div className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 className="text-4xl font-bold text-white mb-8">Our Story</h1>
    <p className="text-lg text-slate-400 mb-6 leading-relaxed">
      Bisstrade was founded by a group of traders who were tired of the "get rich quick" schemes and indicator-heavy systems that dominate the internet.
    </p>
    <p className="text-lg text-slate-400 mb-6 leading-relaxed">
      We believe that trading is a skill that requires discipline, a clear set of rules, and a supportive community. Our mission is to provide the tools and education necessary for anyone to become a consistently profitable trader.
    </p>
    <div className="mt-12 p-8 glass rounded-3xl border-white/5">
      <div className="text-emerald-400 font-bold text-xl mb-2">Our Core Value</div>
      <div className="text-white text-2xl font-bold italic">"Simplicity is the ultimate sophistication."</div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen">
      <Navbar currentPage={page} setPage={setPage} />
      
      <main>
        {page === 'home' && (
          <>
            <Hero onCtaClick={() => setPage('strategies')} />
            <SocialProof />
            <OfferBreakdown />
            <LeadMagnet />
            <Pricing />
          </>
        )}
        {page === 'strategies' && <StrategiesPage />}
        {page === 'education' && <EducationPage />}
        {page === 'about' && <AboutPage />}
      </main>

      <Footer />
    </div>
  );
}
