
import React, { useState, useEffect } from 'react';
import { generateAndyLauSong } from './geminiService';
import { SongData, GenerationState } from './types';
import { 
  Music, 
  CloudRain, 
  Copy, 
  Check, 
  Settings2, 
  Sparkles, 
  Download, 
  Apple, 
  AlertCircle,
  ChevronRight,
  Mic
} from 'lucide-react';

const App: React.FC = () => {
  const [request, setRequest] = useState('关于在雨中目送爱人离去，却还要强颜欢笑的男人。');
  const [pitch, setPitch] = useState('Baritone (磁性中低音)');
  const [era, setEra] = useState('90s Classic (巅峰金曲风)');
  const [song, setSong] = useState<SongData | null>(null);
  const [status, setStatus] = useState<GenerationState>(GenerationState.IDLE);
  const [copied, setCopied] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const handleGenerate = async () => {
    if (!request.trim()) return;
    setStatus(GenerationState.LOADING);
    try {
      const result = await generateAndyLauSong(request, { pitch, era });
      setSong(result);
      setStatus(GenerationState.SUCCESS);
    } catch (error) {
      console.error("Generation Error:", error);
      setStatus(GenerationState.ERROR);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">Andy Lau Legend AI</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 italic bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">
            华式情歌制作人
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto font-light leading-relaxed">
            融合 90 年代经典编曲与磁性唱腔，一键生成极具“刘德华”神韵的苦情神作。
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-400 mb-6">
                <Settings2 className="w-4 h-4" />
                创作灵感与设定
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">故事背景 / 情绪关键词</label>
                  <textarea
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    className="w-full h-32 bg-black/40 border border-white/10 rounded-2xl p-4 text-sm text-slate-200 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all resize-none placeholder:text-slate-700"
                    placeholder="例如：深夜街头、独自抽烟、不再联系..."
                  />
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">唱腔音高</label>
                    <select 
                      value={pitch} 
                      onChange={(e) => setPitch(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-slate-300 outline-none focus:border-indigo-500 appearance-none"
                    >
                      <option>Baritone (磁性中低音 - 推荐)</option>
                      <option>Mellow Bass (温润浑厚)</option>
                      <option>Classic Tenor (经典明亮)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">编曲流派</label>
                    <select 
                      value={era} 
                      onChange={(e) => setEra(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-slate-300 outline-none focus:border-indigo-500 appearance-none"
                    >
                      <option>90s Classic (巅峰金曲风)</option>
                      <option>Acoustic Unplugged (吉他纯享)</option>
                      <option>Modern Reimagined (现代重制版)</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={status === GenerationState.LOADING}
                  className="group relative w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-2xl font-bold tracking-widest transition-all overflow-hidden shadow-lg shadow-indigo-600/20"
                >
                  <div className="relative z-10 flex items-center justify-center gap-2">
                    {status === GenerationState.LOADING ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>开始谱写传说 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </div>
                </button>
              </div>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl">
              <button 
                onClick={() => setShowGuide(!showGuide)}
                className="w-full flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Apple className="w-4 h-4" />
                  Mac 用户打包指南
                </span>
                <span className="text-lg leading-none">{showGuide ? '−' : '+'}</span>
              </button>
              {showGuide && (
                <div className="mt-4 space-y-3 text-[11px] leading-relaxed text-slate-400 border-t border-white/5 pt-4 animate-in slide-in-from-top-2 duration-300">
                  <p><b className="text-white">第一步：</b> 在 Safari 中访问此网页。</p>
                  <p><b className="text-white">第二步：</b> 点击菜单栏 <span className="text-indigo-400 italic">“文件” -> “添加到 Dock”</span>。</p>
                  <p><b className="text-white">第三步：</b> 以后直接从 Dock 栏启动，获得原生 App 体验。</p>
                </div>
              )}
            </div>
          </aside>

          {/* Result Panel */}
          <section className="lg:col-span-8">
            {status === GenerationState.IDLE && (
              <div className="h-[600px] flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[40px] bg-white/[0.01] text-slate-600 p-12 text-center group">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Mic className="w-8 h-8 opacity-20" />
                </div>
                <h3 className="text-xl font-bold text-slate-400 mb-2">等待灵感降临</h3>
                <p className="max-w-xs text-sm leading-relaxed">每一个词句都经过精心雕琢，为您还原那段属于深情男人的黄金岁月。</p>
              </div>
            )}

            {status === GenerationState.LOADING && (
              <div className="h-[600px] flex flex-col items-center justify-center">
                <div className="relative mb-8">
                  <div className="w-32 h-32 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                  <Music className="absolute inset-0 m-auto w-10 h-10 text-indigo-400 animate-pulse" />
                </div>
                <p className="text-indigo-400 font-medium tracking-[0.2em] animate-pulse">正在推敲歌词韵脚...</p>
              </div>
            )}

            {status === GenerationState.ERROR && (
              <div className="h-[600px] flex flex-col items-center justify-center text-rose-400 space-y-4">
                <AlertCircle className="w-16 h-16 opacity-50" />
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-widest">生成异常</h3>
                  <p className="text-sm text-slate-500">请检查网络或 API Key 设置，然后重试。</p>
                </div>
                <button onClick={handleGenerate} className="px-6 py-2 bg-rose-500/10 border border-rose-500/20 rounded-full text-xs font-bold hover:bg-rose-500/20 transition-all">重新生成</button>
              </div>
            )}

            {status === GenerationState.SUCCESS && song && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                {/* Lyrics Section */}
                <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-blue-500"></div>
                  
                  <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-5xl font-black italic tracking-tighter text-white font-serif-sc mb-4 leading-tight uppercase">
                      《{song.title}》
                    </h2>
                    <div className="w-24 h-1 bg-indigo-500/30 rounded-full"></div>
                  </div>

                  <div className="relative group">
                    <button 
                      onClick={() => copyToClipboard(song.lyrics, 'lyrics')}
                      className="absolute -top-4 -right-4 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100"
                    >
                      {copied === 'lyrics' ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-white" />}
                    </button>
                    <div className="whitespace-pre-line text-xl md:text-2xl leading-[2.4] font-serif-sc text-slate-200 text-center max-w-2xl mx-auto selection:bg-indigo-500">
                      {song.lyrics}
                    </div>
                  </div>
                </div>

                {/* Suno AI & Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-6 relative group">
                    <h3 className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold mb-4">Suno AI 音乐指令 (Style)</h3>
                    <p className="text-sm font-mono text-slate-300 bg-black/40 p-4 rounded-2xl border border-white/5 leading-relaxed">
                      {song.sunoPrompt.style}
                    </p>
                    <button 
                      onClick={() => copyToClipboard(song.sunoPrompt.style, 'style')}
                      className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-lg"
                    >
                      {copied === 'style' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6 relative group">
                    <h3 className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-4">Suno AI 编曲描述 (Description)</h3>
                    <p className="text-sm font-mono text-slate-300 bg-black/40 p-4 rounded-2xl border border-white/5 leading-relaxed">
                      {song.sunoPrompt.description}
                    </p>
                    <button 
                      onClick={() => copyToClipboard(song.sunoPrompt.description, 'desc')}
                      className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-lg"
                    >
                      {copied === 'desc' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Musical Analysis */}
                <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8">
                   <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                        <Sparkles className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-bold text-white text-lg">制作人创作随笔</h4>
                        <p className="text-slate-400 text-sm italic leading-relaxed">
                          {song.musicalAnalysis}
                        </p>
                      </div>
                   </div>
                </div>
              </div>
            )}
          </section>
        </main>

        <footer className="mt-24 border-t border-white/5 pt-12 pb-12 text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-slate-700 font-bold">
            Designed for the True Legends • Melodic Perfection AI
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
