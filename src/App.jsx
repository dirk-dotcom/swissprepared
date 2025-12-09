import React, { useState } from 'react';
import { Shield, CheckCircle, AlertTriangle, Droplets, Home, Battery, Radio, Heart, MapPin, ChevronRight, ChevronDown, Menu, X } from 'lucide-react';

// Logo URL - using the uploaded logo
const LOGO_URL = '/logo.png';

export default function PreparednessLanding() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizComplete, setQuizComplete] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const questions = [
    {
      id: 'water',
      icon: Droplets,
      title: 'Water Supply',
      question: 'How many days of drinking water do you have stored per person?',
      options: [
        { label: 'None', value: 0 },
        { label: '1-2 days', value: 25 },
        { label: '3-5 days', value: 50 },
        { label: '7+ days', value: 100 }
      ]
    },
    {
      id: 'food',
      icon: Home,
      title: 'Food Storage',
      question: 'How much non-perishable food do you have that requires no cooking?',
      options: [
        { label: 'None', value: 0 },
        { label: '1-2 days', value: 25 },
        { label: '3-5 days', value: 50 },
        { label: '7+ days', value: 100 }
      ]
    },
    {
      id: 'power',
      icon: Battery,
      title: 'Backup Power',
      question: 'Do you have backup lighting and power sources?',
      options: [
        { label: 'No backup', value: 0 },
        { label: 'Basic flashlight', value: 25 },
        { label: 'Flashlights + power bank', value: 50 },
        { label: 'Full backup system', value: 100 }
      ]
    },
    {
      id: 'communication',
      icon: Radio,
      title: 'Communication',
      question: 'Can you receive emergency information without power or internet?',
      options: [
        { label: 'No', value: 0 },
        { label: 'Battery radio only', value: 25 },
        { label: 'Radio + backup phone charging', value: 50 },
        { label: 'Multiple backup systems', value: 100 }
      ]
    },
    {
      id: 'medical',
      icon: Heart,
      title: 'Medical Supplies',
      question: 'How complete is your first aid kit and medication supply?',
      options: [
        { label: 'No supplies', value: 0 },
        { label: 'Basic first aid', value: 25 },
        { label: 'Good kit + 7 days meds', value: 50 },
        { label: 'Complete medical prep', value: 100 }
      ]
    },
    {
      id: 'plan',
      icon: MapPin,
      title: 'Emergency Plan',
      question: 'Does your family have a documented emergency plan with meeting points?',
      options: [
        { label: 'No plan', value: 0 },
        { label: 'Discussed but not written', value: 25 },
        { label: 'Written plan exists', value: 50 },
        { label: 'Plan practiced regularly', value: 100 }
      ]
    }
  ];

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [questions[currentQuestion].id]: value };
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const calculateScore = () => {
    const values = Object.values(answers);
    if (values.length === 0) return 0;
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  };

  const getScoreCategory = (score) => {
    if (score >= 80) return { label: 'Well Prepared', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' };
    if (score >= 50) return { label: 'Partially Prepared', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
    if (score >= 25) return { label: 'Minimally Prepared', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' };
    return { label: 'Unprepared', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' };
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const faqs = [
    {
      q: "How quickly can I get started?",
      a: "Immediately. After purchase, you'll receive instant access to download your PDF guides. Most families complete their basic setup within one weekend."
    },
    {
      q: "Is this relevant for my country?",
      a: "Yes. Our guides are designed for European households and align with recommendations from civil protection agencies across the EU, UK, and Switzerland. Country-specific guidance is included."
    },
    {
      q: "What if I'm on a tight budget?",
      a: "We include budget-friendly alternatives throughout. The Essentials guide shows how to build core preparedness for under €100, and you can spread purchases over time."
    },
    {
      q: "Is this just fear-mongering?",
      a: "Not at all. Our approach is calm, practical, and based on official government recommendations. Preparedness provides peace of mind, not anxiety."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/95 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Swiss Prepared" className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="font-semibold text-base sm:text-lg">Swiss Prepared</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <button onClick={() => scrollToSection('quiz')} className="text-sm text-zinc-400 hover:text-white transition-colors">
                Assessment
              </button>
              <button onClick={() => scrollToSection('guides')} className="text-sm text-zinc-400 hover:text-white transition-colors">
                Guides
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-sm text-zinc-400 hover:text-white transition-colors">
                FAQ
              </button>
              <button 
                onClick={() => scrollToSection('guides')}
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                Get Protected
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#18181b] border-t border-white/5">
            <div className="px-4 py-4 space-y-3">
              <button 
                onClick={() => scrollToSection('quiz')} 
                className="block w-full text-left text-base text-zinc-300 hover:text-white py-2"
              >
                Assessment
              </button>
              <button 
                onClick={() => scrollToSection('guides')} 
                className="block w-full text-left text-base text-zinc-300 hover:text-white py-2"
              >
                Guides
              </button>
              <button 
                onClick={() => scrollToSection('faq')} 
                className="block w-full text-left text-base text-zinc-300 hover:text-white py-2"
              >
                FAQ
              </button>
              <button 
                onClick={() => scrollToSection('guides')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-3 rounded-lg transition-colors mt-2"
              >
                Get Protected
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
                <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400" />
                <span className="text-xs sm:text-sm text-orange-400">European governments urge citizens to prepare</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                Could You or Your Family Survive{' '}
                <span className="text-orange-400">72 Hours</span>{' '}
                Without Power or Supplies?
              </h1>
              
              <p className="text-base sm:text-lg text-zinc-400 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                Most European households are dangerously unprepared. Our comprehensive guides help you build real resilience—calmly, practically, and affordably.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => scrollToSection('quiz')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 sm:py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 text-base"
                >
                  Take Free Assessment
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => scrollToSection('guides')}
                  className="border border-zinc-700 hover:border-zinc-600 text-white font-medium px-6 py-3 sm:py-3.5 rounded-lg transition-all text-base"
                >
                  View Guides
                </button>
              </div>
            </div>

            {/* Right - Stats Card */}
            <div className="relative mt-4 lg:mt-0">
              <div className="bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <img src={LOGO_URL} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                  <div>
                    <div className="text-sm text-zinc-400">Trusted by</div>
                    <div className="text-xl sm:text-2xl font-bold text-orange-400">12,000+ families</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-zinc-800/50 rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">72h</div>
                    <div className="text-xs sm:text-sm text-zinc-400 mt-1">Minimum prep time</div>
                  </div>
                  <div className="bg-zinc-800/50 rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">€80</div>
                    <div className="text-xs sm:text-sm text-zinc-400 mt-1">Starting budget</div>
                  </div>
                  <div className="bg-zinc-800/50 rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">45+</div>
                    <div className="text-xs sm:text-sm text-zinc-400 mt-1">Page guides</div>
                  </div>
                  <div className="bg-zinc-800/50 rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">24/7</div>
                    <div className="text-xs sm:text-sm text-zinc-400 mt-1">Instant access</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="border-y border-white/5 bg-zinc-900/30 py-4 sm:py-6 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-xs sm:text-sm text-zinc-500">
            <span>Based on guidelines from:</span>
            <span className="text-zinc-300 font-medium">German BBK</span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="text-zinc-300 font-medium">Swedish MSB</span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="text-zinc-300 font-medium">UK Prepare</span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="text-zinc-300 font-medium">Swiss FOCP</span>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section id="quiz" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              How Prepared Are You?
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Take our free 2-minute assessment to discover your household's readiness level.
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8">
            {!quizStarted && !quizComplete && (
              <div className="text-center py-4 sm:py-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-orange-500/10 rounded-full flex items-center justify-center">
                  <img src={LOGO_URL} alt="" className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Free Preparedness Assessment</h3>
                <p className="text-sm sm:text-base text-zinc-400 mb-6 max-w-md mx-auto">
                  Answer 6 quick questions to evaluate your household's emergency readiness across critical categories.
                </p>
                <button
                  onClick={() => setQuizStarted(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg transition-all text-base"
                >
                  Start Assessment
                </button>
              </div>
            )}

            {quizStarted && !quizComplete && (
              <div>
                {/* Progress bar */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex justify-between text-xs sm:text-sm text-zinc-400 mb-2">
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>{Math.round(((currentQuestion) / questions.length) * 100)}% complete</span>
                  </div>
                  <div className="h-1.5 sm:h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-orange-500 transition-all duration-300"
                      style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="text-center mb-6 sm:mb-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-orange-500/10 rounded-xl mb-3 sm:mb-4">
                    {React.createElement(questions[currentQuestion].icon, { className: 'w-6 h-6 sm:w-7 sm:h-7 text-orange-400' })}
                  </div>
                  <div className="text-xs sm:text-sm text-orange-400 font-medium mb-1 sm:mb-2">
                    {questions[currentQuestion].title}
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold px-2">
                    {questions[currentQuestion].question}
                  </h3>
                </div>

                {/* Options */}
                <div className="grid gap-2 sm:gap-3">
                  {questions[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(option.value)}
                      className="w-full text-left p-3 sm:p-4 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 hover:border-orange-500/30 rounded-xl transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm sm:text-base text-zinc-300 group-hover:text-white transition-colors">
                          {option.label}
                        </span>
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-600 group-hover:text-orange-400 transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {quizComplete && (
              <div className="text-center py-4 sm:py-6">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3">
                  <span className={getScoreCategory(calculateScore()).color}>{calculateScore()}%</span>
                </div>
                <div className={`inline-block px-4 py-2 rounded-full text-sm sm:text-base font-medium mb-4 sm:mb-6 ${getScoreCategory(calculateScore()).bg} ${getScoreCategory(calculateScore()).border} border`}>
                  {getScoreCategory(calculateScore()).label}
                </div>
                
                {/* Results breakdown */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-left">
                  {questions.map((q) => {
                    const score = answers[q.id] || 0;
                    const category = getScoreCategory(score);
                    return (
                      <div key={q.id} className={`p-2.5 sm:p-3 rounded-lg ${category.bg} border ${category.border}`}>
                        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                          {React.createElement(q.icon, { className: `w-3.5 h-3.5 sm:w-4 sm:h-4 ${category.color}` })}
                          <span className={`text-xs sm:text-sm font-medium ${category.color}`}>{score}%</span>
                        </div>
                        <div className="text-xs text-zinc-400 text-center">{q.title}</div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm sm:text-base text-zinc-400 mb-5 sm:mb-6 max-w-lg mx-auto">
                  {calculateScore() < 50 
                    ? "Your household has significant gaps in emergency preparedness. Our guides will help you build comprehensive protection quickly and affordably."
                    : calculateScore() < 80
                    ? "You've made a good start, but there's room for improvement. Our guides will help you fill the gaps and create a complete system."
                    : "Excellent work! You're better prepared than most. Our advanced guides can help you refine and maintain your preparedness."}
                </p>

                <button
                  onClick={() => scrollToSection('guides')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg transition-all text-base"
                >
                  View Recommended Guides
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="guides" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Complete Preparedness Guides
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto">
              Comprehensive, actionable guides based on official European government recommendations. Instant PDF download.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {/* Starter */}
            <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="mb-4 sm:mb-5">
                <h3 className="text-lg sm:text-xl font-bold mb-1">72-Hour Essentials</h3>
                <p className="text-sm text-zinc-400">Perfect starting point</p>
              </div>
              
              <div className="mb-5 sm:mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold">€19</span>
                  <span className="text-zinc-500 line-through text-sm">€39</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">One-time purchase</p>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 mb-6 flex-grow">
                {[
                  'Complete 72-hour checklist',
                  'Budget shopping lists',
                  'Water storage guide',
                  'Basic emergency protocols',
                  'Quick reference cards',
                  '45+ pages'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="block w-full text-center border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-semibold py-3 rounded-lg transition-all text-sm sm:text-base"
              >
                Get Essentials Guide
              </a>
            </div>

            {/* Complete - Most Popular */}
            <div className="bg-gradient-to-b from-orange-500/10 to-zinc-900/80 border-2 border-orange-500/50 rounded-2xl p-5 sm:p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
              
              <div className="mb-4 sm:mb-5 mt-2">
                <h3 className="text-lg sm:text-xl font-bold mb-1">Family Complete System</h3>
                <p className="text-sm text-zinc-400">Comprehensive protection</p>
              </div>
              
              <div className="mb-5 sm:mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-orange-400">€49</span>
                  <span className="text-zinc-500 line-through text-sm">€89</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">One-time purchase</p>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 mb-6 flex-grow">
                {[
                  'Everything in Essentials',
                  '14-day extended guide',
                  'Family emergency templates',
                  'Child & elderly protocols',
                  'Pet emergency planning',
                  'Document backup system',
                  'Quarterly review checklists',
                  'Video walkthrough access',
                  '120+ pages'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-all text-sm sm:text-base"
              >
                Get Complete System
              </a>
            </div>

            {/* Expert */}
            <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col">
              <div className="mb-4 sm:mb-5">
                <h3 className="text-lg sm:text-xl font-bold mb-1">Expert Bundle</h3>
                <p className="text-sm text-zinc-400">Maximum preparedness</p>
              </div>
              
              <div className="mb-5 sm:mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold">€89</span>
                  <span className="text-zinc-500 line-through text-sm">€149</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 mt-1">One-time purchase</p>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 mb-6 flex-grow">
                {[
                  'Everything in Complete',
                  'Regional threat assessments',
                  'Advanced security protocols',
                  'Financial prep strategies',
                  'Community organization guide',
                  'Annual update access',
                  '1-on-1 consultation call',
                  'Private community access',
                  '200+ pages'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="block w-full text-center border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-semibold py-3 rounded-lg transition-all text-sm sm:text-base"
              >
                Get Expert Bundle
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Shield, title: '30-Day Guarantee', desc: 'Full refund if not satisfied' },
              { icon: CheckCircle, title: 'Instant Download', desc: 'Access immediately' },
              { icon: Heart, title: 'Lifetime Updates', desc: 'Free guide updates' },
              { icon: MapPin, title: 'EU Compliant', desc: 'Secure payment' }
            ].map((badge, idx) => (
              <div key={idx} className="text-center p-3 sm:p-4">
                <badge.icon className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400 mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-semibold text-white">{badge.title}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{badge.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Trusted by Families Across Europe
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                quote: "Finally, a practical guide that doesn't make you feel like a doomsday prepper. We completed our basic setup in one weekend.",
                author: "Marcus T.",
                location: "Munich, Germany"
              },
              {
                quote: "The checklists are incredibly detailed. I especially appreciated the budget-friendly alternatives throughout.",
                author: "Sophie L.",
                location: "Lyon, France"
              },
              {
                quote: "After the 2024 storms, we realized how unprepared we were. This guide gave us clear steps to protect our family.",
                author: "James & Emma R.",
                location: "Bristol, UK"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-zinc-900/50 border border-white/10 rounded-xl p-4 sm:p-6">
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[1,2,3,4,5].map(star => (
                    <span key={star} className="text-orange-400 text-sm sm:text-base">★</span>
                  ))}
                </div>
                <p className="text-sm sm:text-base text-zinc-300 mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-semibold text-sm sm:text-base text-white">{testimonial.author}</div>
                  <div className="text-xs sm:text-sm text-zinc-500">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-zinc-900/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-zinc-900/80 border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left"
                >
                  <span className="font-semibold text-sm sm:text-base pr-4">{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                    <p className="text-sm sm:text-base text-zinc-400">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
            Don't Wait for the Next Emergency
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 mb-6 sm:mb-8 max-w-xl mx-auto">
            Join 12,000+ European families who've taken control of their household's safety. Start your preparedness journey today.
          </p>
          <button
            onClick={() => scrollToSection('guides')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-lg transition-all text-base sm:text-lg"
          >
            Get Protected Now
          </button>
          <p className="text-xs sm:text-sm text-zinc-500 mt-4">
            30-day money-back guarantee • Instant download • Secure payment
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Swiss Prepared" className="w-5 h-5" />
              <span className="font-semibold text-sm sm:text-base">Swiss Prepared</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="text-center mt-6 sm:mt-8 text-xs sm:text-sm text-zinc-600">
            © 2024 Swiss Prepared. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
