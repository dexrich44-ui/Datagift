import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Share2, 
  Smartphone, 
  Wifi, 
  Gift, 
  MessageCircle, 
  ThumbsUp, 
  Users,
  AlertCircle,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---
type Step = 'intro' | 'quiz' | 'analyzing' | 'success';

interface Comment {
  id: number;
  name: string;
  text: string;
  time: string;
  likes: number;
  avatar: string;
}

interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  time: string;
  avatar: string;
}

// --- Data ---
const QUESTIONS = [
  {
    id: 1,
    question: "Qual é a sua operadora atual?",
    options: ["Vodafone", "Movicel", "Unitel", "Outra"]
  },
  {
    id: 2,
    question: "Com que frequência você usa dados móveis?",
    options: ["Diariamente", "Muitas vezes", "Raramente", "Nunca"]
  },
  {
    id: 3,
    question: "Para que você mais usa a internet?",
    options: ["Redes Sociais", "Vídeos/Streaming", "Trabalho", "Jogos"]
  },
  {
    id: 4,
    question: "Você recomendaria esta promoção a amigos?",
    options: ["Sim", "Com certeza", "Talvez", "Não"]
  }
];

const INITIAL_COMMENTS: Comment[] = [
  {
    id: 1,
    name: "Maria Silva",
    text: "Pensei que era mentira, mas acabei de receber os 60GB! Muito obrigada!",
    time: "2 min atrás",
    likes: 234,
    avatar: "https://picsum.photos/seed/maria/100/100"
  },
  {
    id: 2,
    name: "João Pereira",
    text: "Funciona mesmo! Já estou usando para ver YouTube.",
    time: "5 min atrás",
    likes: 128,
    avatar: "https://picsum.photos/seed/joao/100/100"
  },
  {
    id: 3,
    name: "Carla Santos",
    text: "Demorou uns 10 minutos para ativar, mas chegou. Vale a pena!",
    time: "12 min atrás",
    likes: 89,
    avatar: "https://picsum.photos/seed/carla/100/100"
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ricardo Mendes",
    comment: "Incrível! O resgate foi super rápido e a internet voa. Recomendo para todos que precisam de dados extra.",
    rating: 5,
    time: "1 dia atrás",
    avatar: "https://picsum.photos/seed/ricardo/100/100"
  },
  {
    id: 2,
    name: "Patrícia Lopes",
    comment: "Excelente iniciativa. No início duvidei, mas depois de compartilhar recebi o SMS de confirmação na hora.",
    rating: 5,
    time: "3 dias atrás",
    avatar: "https://picsum.photos/seed/patricia/100/100"
  },
  {
    id: 3,
    name: "Felipe Andrade",
    comment: "Muito bom, recomendo! Usei meus 60GB durante toda a viagem e não tive problemas de conexão.",
    rating: 4,
    time: "5 dias atrás",
    avatar: "https://picsum.photos/seed/felipe/100/100"
  },
  {
    id: 4,
    name: "Beatriz Nogueira",
    comment: "O sistema de compartilhamento é um pouco chato, mas o prêmio é real. Vale os 2 minutos de esforço!",
    rating: 4,
    time: "1 semana atrás",
    avatar: "https://picsum.photos/seed/beatriz/100/100"
  }
];

// --- Components ---

export default function App() {
  const [step, setStep] = useState<Step>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [progress, setProgress] = useState(0);
  const [shareCount, setShareCount] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);

  const startQuiz = () => setStep('quiz');

  const handleAnswer = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setStep('analyzing');
    }
  };

  useEffect(() => {
    if (step === 'analyzing') {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setStep('success');
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [step]);

  useEffect(() => {
    if (step === 'success') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00a859', '#ffffff', '#ffd700']
      });
    }
  }, [step]);

  const handleShare = () => {
    setShareCount(prev => {
      const next = prev + 1;
      if (next >= 10) {
        setIsVerifying(true);
      }
      return next;
    });
    
    // Simulate WhatsApp sharing
    window.open(`whatsapp://send?text=${encodeURIComponent("Achei que era falso, mas recebi mesmo 60GB de dados! Vai lá testar! " + window.location.href)}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 pb-20 font-sans selection:bg-brand selection:text-white">
      {/* Header */}
      <header className="w-full max-w-md bg-white/5 backdrop-blur-md p-4 rounded-2xl shadow-sm mb-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="bg-brand/20 p-2 rounded-lg border border-brand/30">
            <Wifi className="text-brand w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display font-bold text-xl tracking-tight text-white italic leading-none">DATA<span className="text-brand">GIFT</span></h1>
            <span className="text-[8px] uppercase font-bold text-brand tracking-tighter mt-1">Patrocinada pela Unitel</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Oferta de Verão</span>
          <div className="flex items-center gap-1 text-xs font-bold text-accent">
            <Users className="w-3 h-3" />
            <span>{Math.floor(Math.random() * 500) + 1200} online</span>
          </div>
        </div>
      </header>

      <main className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-6 rounded-3xl text-center space-y-6"
            >
              <div className="relative inline-block">
                <div className="px-4 py-1.5 bg-success-bg text-success-text border border-success-text/30 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
                  Oferta Verificada
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.05, 1] }} 
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="bg-brand/10 p-6 rounded-full border border-brand/20 backdrop-blur-sm"
                >
                  <Gift className="w-16 h-16 text-brand" />
                </motion.div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-4xl font-display font-bold text-gradient leading-tight">
                  Ganhe <span className="text-accent underline decoration-accent/30 underline-offset-8">60GB</span> de <br />Dados Grátis
                </h2>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-px w-8 bg-brand/30"></div>
                  <span className="text-[10px] font-bold text-brand uppercase tracking-tighter">Parceria Exclusiva Unitel</span>
                  <div className="h-px w-8 bg-brand/30"></div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[280px] mx-auto">
                  Promoção limitada para comemorar nossa nova rede 5G. Válido para todas as operadoras.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-start gap-3 text-left">
                <AlertCircle className="text-brand w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-gray-300 font-medium">
                  Acesso prioritário disponível apenas para Angola, Portugal e Brasil.
                </p>
              </div>

              <button 
                onClick={startQuiz}
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                <span>COMEÇAR AGORA</span>
                <Smartphone className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Questão {currentQuestion + 1} de {QUESTIONS.length}
                </span>
                <div className="flex gap-1">
                  {QUESTIONS.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 w-6 rounded-full transition-all duration-500 ${i <= currentQuestion ? 'bg-accent shadow-[0_0_8px_#00aaff]' : 'bg-white/10'}`} 
                    />
                  ))}
                </div>
              </div>

              <h2 className="text-2xl font-display font-bold text-gradient mb-8 min-h-[4rem]">
                {QUESTIONS[currentQuestion].question}
              </h2>

              <div className="grid grid-cols-1 gap-3">
                {QUESTIONS[currentQuestion].options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAnswer}
                    className="p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-accent hover:bg-accent/10 transition-all text-left font-semibold text-gray-300 hover:text-accent flex items-center justify-between group"
                  >
                    <span>{option}</span>
                    <CheckCircle2 className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-8 rounded-3xl text-center space-y-8"
            >
              <div className="space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="transparent"
                      className="text-white/5"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="transparent"
                      strokeDasharray="377"
                      strokeDashoffset={377 - (377 * progress) / 100}
                      className="text-brand transition-all duration-300 drop-shadow-[0_0_8px_#007aff]"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-display font-bold text-2xl text-white">
                    {progress}%
                  </div>
                </div>
                <h2 className="text-xl font-bold text-gradient italic tracking-wide">Analizando Rede 5G...</h2>
              </div>
              
              <div className="space-y-4 text-left max-w-xs mx-auto">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <CheckCircle2 className={`w-4 h-4 ${progress > 20 ? 'text-accent shadow-[0_0_8px_#00aaff]' : 'text-white/10'}`} />
                  <span className={progress > 20 ? 'text-white font-medium' : ''}>Dados Capturados</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <CheckCircle2 className={`w-4 h-4 ${progress > 50 ? 'text-accent shadow-[0_0_8px_#00aaff]' : 'text-white/10'}`} />
                  <span className={progress > 50 ? 'text-white font-medium' : ''}>Status Verificado</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <CheckCircle2 className={`w-4 h-4 ${progress > 85 ? 'text-accent shadow-[0_0_8px_#00aaff]' : 'text-white/10'}`} />
                  <span className={progress > 85 ? 'text-white font-medium' : ''}>Ativando 60GB...</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 rounded-3xl text-center space-y-6 border border-brand/30"
            >
              <div className="bg-brand/10 p-4 rounded-2xl flex flex-col items-center gap-2 border border-brand/20">
                <CheckCircle2 className="w-12 h-12 text-accent shadow-[0_0_15px_#00aaff]" />
                <h2 className="text-2xl font-display font-bold text-gradient uppercase italic">Qualificado!</h2>
              </div>

              <div className="space-y-4">
                <p className="text-gray-300 font-medium">
                  Seu pacote de <span className="text-accent font-extrabold underline decoration-accent/30 underline-offset-4">60GB DE DADOS</span> está pronto.
                </p>
                <div className="p-4 bg-accent/5 rounded-xl border border-accent/20 text-[11px] text-accent font-bold uppercase tracking-wider">
                  ⚠️ Verificação Humana Necessária
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <span>Sincronização</span>
                  <span>{Math.min(shareCount * 10, 100)}%</span>
                </div>
                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(shareCount * 10, 100)}%` }}
                    className="progress-bar-fill"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handleShare}
                  className="bg-[#25D366] text-white font-bold py-4 px-8 rounded-2xl shadow-[0_10px_20px_rgba(37,211,102,0.2)] active:scale-95 transition-all w-full flex items-center justify-center gap-3 text-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  WHATSAPP CLOUD
                </button>
                <p className="text-[10px] text-gray-500 font-medium">Compartilhe até completar 100%</p>
                
                <button 
                  disabled={shareCount < 10}
                  className={`flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold transition-all w-full ${shareCount >= 10 ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-white/5 text-gray-600 cursor-not-allowed border border-white/5'}`}
                >
                  {isVerifying ? "PROCESSANDO..." : "RESGATAR 60GB"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Section */}
        <section className="mt-12 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="font-display font-bold text-gradient text-2xl uppercase tracking-tighter italic">Voz dos Usuários</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Mais de 45.000 pessoas já resgataram</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {TESTIMONIALS.map((t) => (
              <motion.div 
                key={t.id}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-3xl space-y-4"
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-12 h-12 rounded-full border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-white text-sm">{t.name}</h4>
                      <div className="flex gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${i < t.rating ? 'text-yellow-400 fill-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.3)]' : 'text-gray-700'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter">{t.time}</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed italic">"{t.comment}"</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Fake Comments Section */}
        <section className="mt-8 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-gray-400 flex items-center gap-2 text-xs uppercase tracking-widest">
              <MessageCircle className="w-4 h-4 text-brand" />
              Feed em Tempo Real
            </h3>
          </div>
          
          <div className="space-y-3">
            {INITIAL_COMMENTS.map((comment) => (
              <motion.div 
                key={comment.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: comment.id * 0.2 }}
                className="bg-white/5 p-4 rounded-2xl border border-white/5 backdrop-blur-sm"
              >
                <div className="flex gap-3">
                  <img 
                    src={comment.avatar} 
                    alt={comment.name} 
                    className="w-10 h-10 rounded-full border border-white/10 grayscale brightness-125"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white/90">{comment.name}</span>
                      <span className="text-[9px] text-gray-600 font-bold uppercase">{comment.time}</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{comment.text}</p>
                    <div className="flex items-center gap-4 pt-1">
                      <button className="flex items-center gap-1 text-[9px] font-bold text-gray-600 hover:text-accent transition-colors">
                        <ThumbsUp className="w-2.5 h-2.5" />
                        {comment.likes}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Statistics/Footer */}
        <footer className="mt-12 text-center space-y-8 border-t border-white/5 pt-12">
          <div className="flex justify-around items-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white tracking-tighter">42.9k</span>
              <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest mt-1">Usuários Ativos</span>
            </div>
            <div className="flex flex-col items-center px-4 border-x border-white/5">
              <span className="text-2xl font-bold text-white tracking-tighter">5G / LTE</span>
              <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest mt-1">Redes</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white tracking-tighter">98%</span>
              <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest mt-1">Sucesso</span>
            </div>
          </div>
          <p className="text-[9px] text-gray-600 px-6 leading-relaxed max-w-[280px] mx-auto">
            OFICIALMENTE PATROCINADA PELA UNITEL. © 2026 DATAGIFT SYSTEMS ENG. ACESSO SEGURO VIA ENCRIPTRAÇÃO AES-256.
          </p>
        </footer>
      </main>

      {/* Real-time Toast Mockup (Live Feed Style) */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 pointer-events-none w-full max-w-xs">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -10] }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 8 }}
          className="text-[#444] text-[13px] text-center flex items-center justify-center gap-2"
        >
          <span className="status-dot"></span>
          <span>Ana Paula Rigon acaba de resgatar 60GB (Há 1 min)</span>
        </motion.div>
      </div>
    </div>
  );
}
