import React, { useState, useEffect } from 'react';
import { Menu, X, Star, Shield, Zap, TrendingUp, ChevronRight, Clock, Award, Users, MessageCircle, HelpCircle, GamepadIcon, Sparkles, Truck, CreditCard, Headphones, Gem, ShoppingBag } from 'lucide-react';

// Enhanced Floating Item with more variations
const FloatingItem = ({ emoji, delay, duration, startX, startY, size = 4 }) => (
  <div
    className={`absolute opacity-20 hover:opacity-40 transition-opacity duration-1000 text-${size}xl`}
    style={{
      left: `${startX}%`,
      top: `${startY}%`,
      animation: `float ${duration}s ease-in-out ${delay}s infinite`,
      filter: 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.3))'
    }}
  >
    {emoji}
  </div>
);

// ROBLOX-style Feature Card
const FeatureCard = ({ icon: Icon, title, description, delay, highlight = false }) => (
  <div 
    className={`group relative overflow-hidden rounded-2xl p-6 sm:p-8 border transition-all duration-500 hover:transform hover:scale-105 ${
      highlight 
        ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 shadow-2xl shadow-green-500/20' 
        : 'bg-white/5 backdrop-blur-xl border-white/10 hover:border-green-500/50'
    }`}
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    {/* Animated background gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
      highlight ? 'from-green-600/10 to-emerald-600/10' : 'from-green-600/5 to-emerald-600/5'
    }`} />
    
    {/* Icon with glow effect */}
    <div className="relative mb-4 sm:mb-6">
      <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
      <div className={`relative bg-gradient-to-r from-green-600 to-emerald-600 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center ${
        highlight ? 'shadow-lg shadow-green-500/50' : ''
      }`}>
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </div>
    </div>
    
    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-green-300 transition-colors">
      {title}
    </h3>
    <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
      {description}
    </p>
    
    {/* Hover shine effect */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
  </div>
);

// Enhanced Category Card
const CategoryCard = ({ emoji, name, count, gradient, delay, popular = false }) => (
  <div 
    className="group cursor-pointer relative overflow-hidden rounded-3xl"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    {popular && (
      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-bold shadow-lg shadow-yellow-500/25">
          🔥 POPULAR
        </div>
      </div>
    )}
    
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
    <div className="relative bg-black/60 backdrop-blur-2xl border-2 border-white/20 group-hover:border-green-400/60 rounded-3xl p-6 sm:p-8 transition-all duration-500 hover:transform hover:scale-105">
      <div className="text-5xl sm:text-7xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-500 filter drop-shadow-2xl">
        {emoji}
      </div>
      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">{name}</h3>
      <p className="text-green-300 font-semibold text-base sm:text-lg">{count} Items</p>
    </div>
  </div>
);

// ROBLOX-style Product Card
const ProductCard = ({ image, name, price, rarity, rating, delay, game, trending = false }) => (
  <div 
    className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border-2 border-white/10 hover:border-green-400/60 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer shadow-2xl shadow-black/20"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    {/* Product Image/Emoji Section */}
    <div className="relative bg-gradient-to-br from-green-900/40 to-emerald-900/40 p-6 sm:p-10 flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600/0 to-emerald-600/0 group-hover:from-green-600/20 group-hover:to-emerald-600/20 transition-all duration-500" />
      
      {/* Game badge */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1 border border-white/20">
        <span className="text-green-300 text-xs sm:text-sm font-semibold">{game}</span>
      </div>
      
      {/* Trending badge */}
      {trending && (
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full px-2 py-1 sm:px-3 sm:py-1">
          <span className="text-white text-xs sm:text-sm font-bold flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            TRENDING
          </span>
        </div>
      )}
      
      {/* Product image/emoji */}
      <div className="relative z-10">
        <div className="text-6xl sm:text-8xl transform group-hover:scale-110 transition-transform duration-500 filter drop-shadow-2xl">
          {image}
        </div>
      </div>
    </div>

    {/* Product Info */}
    <div className="p-4 sm:p-6">
      {/* Rarity and Rating */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <span className={`px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 ${
          rarity === 'GODLY' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' :
          rarity === 'ANCIENT' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
          'bg-blue-500/20 text-blue-300 border-blue-500/40'
        }`}>
          {rarity}
        </span>
        <div className="flex items-center space-x-2 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1 border border-white/20">
          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white font-bold text-sm sm:text-base">{rating}</span>
        </div>
      </div>

      {/* Product Name */}
      <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 group-hover:text-green-300 transition-colors leading-tight">
        {name}
      </h3>

      {/* Price and Buy Button */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
            ${price}
          </span>
          <div className="text-green-300 text-xs sm:text-sm font-semibold">INSTANT DELIVERY</div>
        </div>
        <button className="group relative bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-110 shadow-lg shadow-green-500/25 overflow-hidden text-sm sm:text-base">
          <span className="relative z-10 flex items-center space-x-1 sm:space-x-2">
            <ShoppingBag className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>BUY NOW</span>
          </span>
          <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
        </button>
      </div>
    </div>
  </div>
);

// Process Step Component
const ProcessStep = ({ number, title, description, delay }) => (
  <div 
    className="group text-center relative"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    {/* Connecting line */}
    <div className="absolute top-6 sm:top-8 left-1/2 w-full h-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 transform -translate-x-1/2 -z-10" />
    
    <div className="relative mb-4 sm:mb-6">
      <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto border-4 border-black/20 shadow-2xl shadow-green-500/25">
        <span className="text-xl sm:text-2xl font-bold text-white">{number}</span>
      </div>
    </div>
    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-green-300 transition-colors">
      {title}
    </h3>
    <p className="text-gray-300 leading-relaxed text-base sm:text-lg max-w-xs mx-auto">
      {description}
    </p>
  </div>
);

// Enhanced FAQ Item
const FAQItem = ({ question, answer, delay }) => (
  <div 
    className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border-2 border-white/10 hover:border-green-500/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-2 sm:p-3 mt-1">
        <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-green-300 transition-colors">
          {question}
        </h3>
        <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
          {answer}
        </p>
      </div>
    </div>
  </div>
);

// Game Section for Trending
const GameSection = ({ title, items, gradient, emoji, delay, activeUsers }) => (
  <div 
    className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border-2 border-white/10 hover:border-green-500/50 transition-all duration-500 hover:transform hover:scale-105"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s both` }}
  >
    {/* Header */}
    <div className="flex items-center justify-between mb-4 sm:mb-6">
      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className={`w-3 h-8 sm:w-4 sm:h-12 rounded-full bg-gradient-to-b ${gradient} shadow-lg`} />
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">{title}</h3>
          <p className="text-green-300 text-xs sm:text-sm font-semibold">{activeUsers} online</p>
        </div>
      </div>
      <span className="text-3xl sm:text-4xl">{emoji}</span>
    </div>

    {/* Items List */}
    <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
      {items.map((item, index) => (
        <div key={index} className="flex justify-between items-center py-2 px-3 sm:py-3 sm:px-4 rounded-xl bg-black/30 border border-white/10 hover:border-green-500/30 transition-colors group/item">
          <span className="text-gray-200 text-sm sm:text-base group-hover/item:text-white transition-colors">{item.name}</span>
          <span className="text-green-400 font-bold text-base sm:text-lg">{item.price}</span>
        </div>
      ))}
    </div>

    {/* View Menu Button */}
    <button className="w-full group relative bg-white/10 hover:bg-white/20 text-white py-3 sm:py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 border-2 border-white/20 hover:border-green-500/50 overflow-hidden text-sm sm:text-base">
      <span className="relative z-10 flex items-center justify-center space-x-1 sm:space-x-2">
        <span>View Menu</span>
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform" />
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
    </button>
  </div>
);

export default function RoCartHomepage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const trendingGames = [
    {
      title: "Grow a Garden",
      emoji: "🌱",
      gradient: "from-green-400 to-emerald-400",
      activeUsers: "2.4K",
      items: [
        { name: "Raccoon", price: "3'8" },
        { name: "Kitcuna", price: "3'0" },
        { name: "Gingerscope", price: "3'8" },
        { name: "Bat Knife", price: "3'0" }
      ],
      delay: 0.2
    },
    {
      title: "Murder Mystery 2",
      emoji: "🔪",
      gradient: "from-red-400 to-pink-400",
      activeUsers: "3.1K",
      items: [
        { name: "Steal A Instinct", price: "3'8" },
        { name: "Stool A Instinct", price: "3'0" },
        { name: "Combination", price: "3'8" }
      ],
      delay: 0.4
    },
    {
      title: "Adopt Me",
      emoji: "🐾",
      gradient: "from-blue-400 to-cyan-400",
      activeUsers: "4.2K",
      items: [
        { name: "Elephant", price: "3'8" },
        { name: "Cow", price: "3'0" }
      ],
      delay: 0.6
    }
  ];

  const featuredProducts = [
    { image: "🔫", name: "Chroma Luger", price: "45.99", rarity: "GODLY", rating: "4.9", game: "MM2", trending: true },
    { image: "🐉", name: "Ice Dragon", price: "89.99", rarity: "ANCIENT", rating: "5.0", game: "Adopt Me", trending: true },
    { image: "⚔️", name: "Elderwood Scythe", price: "129.99", rarity: "ANCIENT", rating: "4.8", game: "MM2", trending: false },
    { image: "💎", name: "Frost Saber", price: "24.99", rarity: "LEGENDARY", rating: "4.7", game: "Blade Ball", trending: true }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-green-950 to-slate-950 overflow-hidden">
      {/* Enhanced Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
          25% { transform: translate(20px, -20px) rotate(5deg) scale(1.1); }
          50% { transform: translate(-15px, 15px) rotate(-5deg) scale(0.9); }
          75% { transform: translate(25px, 10px) rotate(3deg) scale(1.05); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.1); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(34, 197, 94, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(34, 197, 94, 0.6)); }
        }
      `}</style>

      {/* ROBLOX-style Floating Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Main floating items */}
        <FloatingItem emoji="🎮" delay={0} duration={20} startX={5} startY={15} size={6} />
        <FloatingItem emoji="💎" delay={2} duration={18} startX={85} startY={10} size={5} />
        <FloatingItem emoji="⚔️" delay={4} duration={22} startX={12} startY={75} size={7} />
        <FloatingItem emoji="🌟" delay={1} duration={16} startX={88} startY={65} size={4} />
        <FloatingItem emoji="🛡️" delay={3} duration={19} startX={45} startY={85} size={6} />
        <FloatingItem emoji="🔫" delay={5} duration={21} startX={65} startY={35} size={5} />
        
        {/* Game-specific items */}
        <FloatingItem emoji="🌱" delay={1.5} duration={17} startX={92} startY={25} size={4} />
        <FloatingItem emoji="🔪" delay={3.5} duration={23} startX={8} startY={45} size={5} />
        <FloatingItem emoji="🐾" delay={4.5} duration={15} startX={75} startY={80} size={6} />
        <FloatingItem emoji="⚡" delay={2.2} duration={14} startX={25} startY={20} size={3} />
        <FloatingItem emoji="🎯" delay={3.8} duration={18} startX={60} startY={60} size={4} />
        
        {/* Animated sparkles with glow */}
        <div className="absolute top-1/4 left-1/4 text-3xl opacity-30 animate-bounce" style={{ animationDelay: '0.5s', animation: 'bounce 3s ease-in-out infinite, glow 2s ease-in-out infinite' }}>✨</div>
        <div className="absolute top-3/4 left-3/4 text-3xl opacity-40 animate-bounce" style={{ animationDelay: '1s', animation: 'bounce 4s ease-in-out infinite, glow 3s ease-in-out infinite' }}>✨</div>
        <div className="absolute top-1/3 right-1/4 text-2xl opacity-50 animate-bounce" style={{ animationDelay: '1.5s', animation: 'bounce 3.5s ease-in-out infinite, glow 2.5s ease-in-out infinite' }}>⭐</div>
        <div className="absolute top-2/3 left-1/3 text-4xl opacity-25 animate-bounce" style={{ animationDelay: '2s', animation: 'bounce 5s ease-in-out infinite, glow 4s ease-in-out infinite' }}>💫</div>
        
        {/* ROBLOX-style grid background */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(34,197,94,0.1) 1px, transparent 1px),
            linear-gradient(180deg, rgba(34,197,94,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Enhanced Cursor Glow */}
      <div 
        className="pointer-events-none fixed w-96 h-96 rounded-full bg-gradient-to-r from-green-600/15 to-emerald-600/15 blur-3xl transition-all duration-200"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* ROBLOX-style Navbar */}
      <nav className="relative z-50 bg-black/40 backdrop-blur-2xl border-b-2 border-green-500/20 sticky top-0 shadow-2xl shadow-green-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            {/* Enhanced Logo */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur-xl opacity-75 animate-pulse" />
                <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-2xl shadow-green-500/25 border-2 border-white/20">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-spin-slow" style={{ animation: 'spin-slow 8s linear infinite' }} />
                </div>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 text-transparent bg-clip-text tracking-tight">
                  ROCART
                </span>
                <div className="text-green-300 text-xs sm:text-sm font-semibold tracking-wider">ROBLOX MARKETPLACE</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 sm:space-x-8">
              {['Shop', 'Trending', 'How It Works', 'FAQ', 'Support'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} 
                   className="text-gray-300 hover:text-green-400 transition-all duration-300 font-semibold text-base sm:text-lg hover:scale-110">
                  {item}
                </a>
              ))}
              <button className="group relative bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-2xl font-bold transition-all duration-300 transform hover:scale-110 shadow-2xl shadow-green-500/25 overflow-hidden text-sm sm:text-base">
                <span className="relative z-10 flex items-center space-x-1 sm:space-x-2">
                  <Gem className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>GET STARTED</span>
                </span>
                <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden text-white bg-green-600/20 p-2 rounded-xl border border-green-500/30"
            >
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-black/80 backdrop-blur-2xl border-t border-green-500/20">
            <div className="px-4 sm:px-6 py-4 space-y-3">
              {['Shop', 'Trending', 'How It Works', 'FAQ', 'Support'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} 
                   className="block text-gray-300 hover:text-green-400 transition-colors text-base font-semibold py-2">
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-2xl font-bold text-base">
                GET STARTED
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Enhanced Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 md:pt-24 pb-16 sm:pb-20 md:pb-32">
        {/* ROBLOX-style Animated Badge */}
        <div 
          className="flex justify-center mb-8 sm:mb-12"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-500/40 rounded-xl px-4 py-2 backdrop-blur-xl shadow-2xl shadow-green-500/20">
            <div className="flex space-x-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" style={{ animationDelay: '0.2s' }}></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" style={{ animationDelay: '0.4s' }}></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            </div>
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-300 font-bold text-sm tracking-wide">TRUSTED BY 50K+ GAMERS</span>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="text-center">
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight tracking-tight"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
          >
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 text-transparent bg-clip-text">
              BUY
            </span>
            <br />
            <span className="text-white text-2xl sm:text-3xl md:text-4xl">YOUR FAVORITE</span>
            <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 text-transparent bg-clip-text">
              ITEMS
            </span>
          </h1>

          <div 
            className="mb-6 sm:mb-8"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 leading-relaxed">
              Fast, Safe, and Easy
              <br />
              <span className="text-lg sm:text-xl md:text-2xl text-green-400">with Rocart!</span>
            </h2>
          </div>

          <p 
            className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-12 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed px-4"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.8s both' }}
          >
            <span className="font-bold text-green-300">Rocart</span> - the fastest, safest shop for in-game items with automated delivery.
            <br />
            <span className="text-green-400 font-semibold text-sm sm:text-base">Get what you need in seconds.</span>
            <br />
            <span className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-3 block">
              For items in <span className="text-green-300">Murder Mystery 2</span>, <span className="text-green-300">Grow a Garden</span>, <span className="text-green-300">Blox Fruits</span>, <span className="text-green-300">Steal a Brainrot</span>, <span className="text-green-300">Blade Ball</span>.
            </span>
          </p>

          {/* Enhanced CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 px-4"
            style={{ animation: 'fadeInUp 0.8s ease-out 1s both' }}
          >
            <button className="group relative bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/25 overflow-hidden min-h-[50px] flex items-center justify-center">
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>BROWSE ITEMS</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>
            
            <button className="group relative bg-white/10 hover:bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg backdrop-blur-xl border-2 border-white/20 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105 overflow-hidden min-h-[50px] flex items-center justify-center">
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>VIEW TRENDING 🔥</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>
          </div>

          {/* Enhanced Stats */}
          <div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-2xl sm:max-w-4xl mx-auto px-4"
            style={{ animation: 'fadeInUp 0.8s ease-out 1.2s both' }}
          >
            {[
              { icon: Users, label: "ACTIVE USERS", value: "50K+", color: "from-green-400 to-emerald-400" },
              { icon: Clock, label: "AVG DELIVERY", value: "< 5 MIN", color: "from-blue-400 to-cyan-400" },
              { icon: Shield, label: "SECURE", value: "100%", color: "from-purple-400 to-pink-400" },
              { icon: Award, label: "TRUST SCORE", value: "4.9/5", color: "from-yellow-400 to-orange-400" }
            ].map((stat, index) => (
              <div key={index} className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 border-white/10 hover:border-green-500/50 transition-all duration-500 hover:transform hover:scale-105">
                <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg`}>
                  <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-gray-400 font-semibold text-xs sm:text-sm tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Now Section */}
      <div id="trending" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            TRENDING <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">NOW</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
            Items gaining popularity right now.
            <br />
            <span className="text-green-400 font-semibold text-base sm:text-lg">Most users are active on their catalog pages.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {trendingGames.map((game, index) => (
            <GameSection
              key={index}
              title={game.title}
              items={game.items}
              gradient={game.gradient}
              emoji={game.emoji}
              activeUsers={game.activeUsers}
              delay={game.delay}
            />
          ))}
        </div>
      </div>

      {/* Why Choose Rocart Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            WHY CHOOSE <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">ROCART</span>?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl sm:max-w-4xl mx-auto leading-relaxed">
            Enjoy lightning-fast delivery, unbeatable prices, and a safe, secure shopping experience for all your favorite Roblox items. 
            <span className="text-green-400 font-semibold text-base sm:text-lg"> Our dedicated support team is always here to help!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <FeatureCard 
            icon={Award}
            title="Best Prices"
            description="Rocart has the best prices, keeping everything cheap and easy so you can get the items you want without stress."
            delay={0.2}
            highlight={true}
          />
          <FeatureCard 
            icon={Shield}
            title="Security"
            description="Your Financial Security Is Our Top Priority, We Ensure Safe And Compliant Processing Of All Payments."
            delay={0.4}
          />
          <FeatureCard 
            icon={Headphones}
            title="24/7 Support"
            description="Our Dedicated Support Team is Available To Assist You With Any Questions Or Concerns."
            delay={0.6}
          />
          <FeatureCard 
            icon={GamepadIcon}
            title="Wide Collection"
            description="We offer a huge collection of Roblox items from MM2, Adopt Me, and many more popular games."
            delay={0.8}
          />
        </div>
      </div>

      {/* How Rocart Works Section */}
      <div id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            HOW <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">ROCART</span> WORKS
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
            Buying items on Rocart is designed to be simple, fast, and reliable!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          <ProcessStep 
            number="1"
            title="Choose Your Game"
            description="Begin by selecting the game you're interested in, such as Murder Mystery 2, Grow a Garden, Steal a Brainrot or Blade Ball."
            delay={0.2}
          />
          <ProcessStep 
            number="2"
            title="Follow the Tutorial"
            description="Choose a product you like, add it to your cart, and proceed to checkout. After completing your purchase, send us your Roblox username."
            delay={0.4}
          />
          <ProcessStep 
            number="3"
            title="Instant Delivery"
            description="Every order is handled with priority and care, ensuring your items reach your account swiftly. A short wait, and you'll be ready to enjoy them."
            delay={0.6}
          />
          <ProcessStep 
            number="4"
            title="24/7 Support"
            description="If you have any questions or encounter any issues, our friendly support team is available around the clock to assist you."
            delay={0.8}
          />
        </div>
      </div>

      {/* Categories Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            SHOP BY <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">CATEGORY</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
            Explore our vast collection of premium game items across all popular Roblox games
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <CategoryCard 
            emoji="⚔️"
            name="Godly"
            count="150+"
            gradient="from-yellow-500 to-orange-500"
            delay={0.2}
            popular={true}
          />
          <CategoryCard 
            emoji="🐉"
            name="Ancient"
            count="75+"
            gradient="from-purple-500 to-pink-500"
            delay={0.4}
          />
          <CategoryCard 
            emoji="💎"
            name="Legendary"
            count="200+"
            gradient="from-blue-500 to-cyan-500"
            delay={0.6}
            popular={true}
          />
          <CategoryCard 
            emoji="🌟"
            name="Limited"
            count="50+"
            gradient="from-green-500 to-emerald-500"
            delay={0.8}
          />
        </div>
      </div>

      {/* Featured Products */}
      <div id="shop" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            FEATURED <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">ITEMS</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
            Most popular items this week across all games
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              name={product.name}
              price={product.price}
              rarity={product.rarity}
              rating={product.rating}
              game={product.game}
              trending={product.trending}
              delay={0.2 + index * 0.2}
            />
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <button className="group relative bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-8 sm:px-12 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/25 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center space-x-2 sm:space-x-3">
              <span>VIEW ALL PRODUCTS</span>
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            HAVE QUESTIONS? <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">WE GOT YOU!</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed">
            Got questions? We've got answers! Our support team is here to help 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-6 sm:mb-8 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
              ITEMS?
            </h3>
            <FAQItem 
              question="What is your refund policy?"
              answer="We offer refunds within 24 hours of purchase if items haven't been delivered. Contact our support team for assistance with any issues."
              delay={0.2}
            />
            <FAQItem 
              question="How do I receive my purchased items?"
              answer="After purchase, our team will contact you in-game within minutes to deliver your items directly to your Roblox account. Make sure your username is correct!"
              delay={0.4}
            />
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-6 sm:mb-8 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
              PURCHASING?
            </h3>
            <FAQItem 
              question="Can I trade my in-game items for items on Rocart?"
              answer="Currently, we only accept monetary payments through secure methods. We're working on implementing item trading systems for the future."
              delay={0.6}
            />
            <FAQItem 
              question="Can I get free items?"
              answer="We regularly run promotions, giveaways, and events where you can win free items! Follow our social media and join our Discord for updates."
              delay={0.8}
            />
            <FAQItem 
              question="Is Rocart a trusted place to buy game items?"
              answer="Absolutely! We've served over 50,000 satisfied customers with a 4.9/5 trust rating. Our instant delivery and 24/7 support ensure a safe experience."
              delay={1.0}
            />
            <FAQItem 
              question="What if I don't receive my items after purchasing?"
              answer="Contact our 24/7 support team immediately through Discord or email. We guarantee delivery within 5 minutes or your money back - no questions asked."
              delay={1.2}
            />
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="relative z-10 bg-black/60 backdrop-blur-2xl border-t-2 border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12">
            {/* ROCART Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur-lg opacity-75" />
                  <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border-2 border-white/20">
                    <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text tracking-tight">
                    ROCART
                  </span>
                  <div className="text-green-300 text-sm sm:text-lg font-semibold tracking-wide">ROBLOX MARKETPLACE</div>
                </div>
              </div>
              <p className="text-gray-500 text-sm sm:text-lg">
                © 2025 Rocart. All rights reserved.
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-4 sm:mb-6 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
                SOCIAL MEDIA
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {['Twitter', 'YouTube', 'TikTok', 'Discord'].map((platform) => (
                  <li key={platform}>
                    <a href="#" className="text-gray-400 hover:text-green-400 transition-all duration-300 font-semibold text-base sm:text-lg hover:translate-x-2 inline-block">
                      {platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Us */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-4 sm:mb-6 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
                ABOUT US
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {['How We Work', 'Why Us', 'FAQ', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-green-400 transition-all duration-300 font-semibold text-base sm:text-lg hover:translate-x-2 inline-block">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}