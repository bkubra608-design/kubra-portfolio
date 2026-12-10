import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import { terminalCommands } from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  response: string;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'init-1',
      command: 'system.boot',
      response: 'Kubra Muhammad Terminal v2.6.0 initialized.\nType "help" to view available instructions, or explore topics directly.'
    }
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [history, setHistory] = useState<string[]>(['help']);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = input.trim().toLowerCase();
    if (!cleanCmd) return;

    setHistory((prev) => [...prev, cleanCmd]);
    setHistoryIndex(-1);

    if (cleanCmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    if (cleanCmd === 'date') {
      setLogs((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          command: input,
          response: new Date().toUTCString()
        }
      ]);
      setInput('');
      return;
    }

    const response =
      terminalCommands[cleanCmd] ||
      `Command not recognized: "${cleanCmd}". Type "help" to see available instructions.`;

    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: input,
        response
      }
    ]);

    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < history.length) {
          setHistoryIndex(nextIndex);
          setInput(history[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInput('');
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 pointer-events-none">
        {/* Backdrop */}
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm pointer-events-auto"
        />

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          className="pointer-events-auto relative w-full max-w-2xl rounded-2xl bg-[#090a12]/95 border border-purple-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden font-mono flex flex-col h-[480px]"
        >
          {/* Title Bar */}
          <div className="px-4 py-3 bg-[#111220] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-slate-400 ml-2 font-mono flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                kubra@interactive-cli:~
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] bg-purple-950/60 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded">
                Live Interactive Mode
              </span>
              <button
                onClick={onClose}
                className="hover:text-white p-1 rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick command suggestion pills */}
          <div className="px-4 py-2 bg-[#0c0d16] border-b border-white/5 flex items-center gap-1.5 overflow-x-auto text-[11px] text-slate-400">
            <span className="text-slate-500 shrink-0">Try:</span>
            {['help', 'about', 'skills', 'ledger', 'projects', 'contact'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setInput(cmd);
                  inputRef.current?.focus();
                }}
                className="px-2 py-0.5 rounded bg-white/5 hover:bg-purple-600/20 hover:text-purple-300 transition-colors shrink-0"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Logs Output */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-relaxed text-slate-100">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <span className="text-purple-400 font-bold">➜</span>
                  <span className="text-slate-500">~</span>
                  <span className="text-white font-semibold">{log.command}</span>
                </div>
                <div className="text-slate-300 whitespace-pre-wrap pl-4 border-l border-purple-500/20">
                  {log.response}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Prompt Input Form */}
          <form
            onSubmit={handleCommand}
            className="p-3 bg-[#0d0e18] border-t border-white/10 flex items-center gap-2"
          >
            <span className="text-purple-400 font-bold text-sm">➜</span>
            <span className="text-cyan-400 text-xs">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'skills', 'projects'..."
              className="flex-1 bg-transparent text-white text-xs font-mono placeholder-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-purple-600 text-white hover:bg-purple-500 transition-colors"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
