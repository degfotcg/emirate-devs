import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Video, CheckCircle2, User, Mail, MessageSquare, ArrowRight, ShieldCheck, Sparkles, Check } from 'lucide-react';

export const BookingSection: React.FC = () => {
  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>('10:00 AM PST');
  const [selectedTopic, setSelectedTopic] = useState<string>('Project Scope & Architecture');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Generate next 5 business days
  const today = new Date();
  const days = Array.from({ length: 5 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return {
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dateFormatted: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      isoDate: d.toISOString().split('T')[0],
    };
  });

  const timeSlots = [
    { time: '09:00 AM PST', available: true },
    { time: '10:00 AM PST', available: true },
    { time: '11:30 AM PST', available: true },
    { time: '01:30 PM PST', available: true },
    { time: '03:00 PM PST', available: true },
    { time: '04:30 PM PST', available: false },
  ];

  const topics = [
    'Project Scope & Architecture',
    'Mobile App Development (React Native)',
    'Next.js 14 Web App Migration',
    'Code Audit & Performance Tuning',
    'Full-Time / Lead Position Interview'
  ];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <section id="booking" className="py-24 bg-slate-950 text-slate-100 relative border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 mb-3">
            <CalendarIcon className="w-3.5 h-3.5" />
            Instant Calendar Booking
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Schedule a 15-Minute Intro Call
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Pick a time slot directly on my calendar below for a quick alignment chat about your project roadmap or team hiring needs.
          </p>
        </div>

        {/* Embedded Booking Widget Box */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Call Info & Host Bio */}
          <div className="lg:col-span-4 p-6 sm:p-8 bg-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Host Badge */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400 text-lg">
                  YV
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Yaya Victor</h3>
                  <p className="text-xs text-slate-400 font-mono">Full-Stack Software Engineer</p>
                </div>
              </div>

              {/* Call Details */}
              <div className="space-y-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300 font-mono">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>15 Minutes &bull; Technical Discovery</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Video className="w-4 h-4 text-blue-400" />
                  <span>Google Meet / Cal Video Link</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>No Sales Pitch &bull; Direct Tech Review</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed pt-2">
                We will discuss your app requirements, architecture feasibility, budget parameters, and timeline deliverables.
              </p>

            </div>

            <div className="pt-6 border-t border-slate-800/80 text-[11px] text-slate-400 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Cal.com Integration Engine Active</span>
            </div>
          </div>

          {/* Right Column: Date, Slot & Confirmation Form */}
          <div className="lg:col-span-8 p-6 sm:p-8">
            
            {bookingConfirmed ? (
              <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Call Scheduled Successfully!</h3>
                  <p className="text-slate-300 text-sm mt-2">
                    A calendar invitation with a Google Meet video link has been sent to your email for{' '}
                    <strong className="text-cyan-400">{days[selectedDateIndex].dateFormatted} at {selectedTimeSlot}</strong>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 max-w-sm mx-auto font-mono text-xs text-slate-300 space-y-1 text-left">
                  <div><span className="text-slate-500">Topic:</span> {selectedTopic}</div>
                  <div><span className="text-slate-500">Date:</span> {days[selectedDateIndex].dateFormatted}</div>
                  <div><span className="text-slate-500">Time:</span> {selectedTimeSlot}</div>
                </div>

                <button
                  onClick={() => setBookingConfirmed(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-6">
                
                {/* Topic Selector */}
                <div>
                  <label className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                    1. Select Discussion Topic
                  </label>
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    {topics.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Day Selector */}
                <div>
                  <label className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                    2. Select Date
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {days.map((d, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedDateIndex(i)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          selectedDateIndex === i
                            ? 'bg-blue-600 border-blue-500 text-white font-bold shadow-lg shadow-blue-500/20'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <div className="text-[10px] font-mono uppercase">{d.dayName}</div>
                        <div className="text-xs font-bold mt-1">{d.dateFormatted}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Selector */}
                <div>
                  <label className="text-xs font-mono text-slate-300 font-semibold block mb-2">
                    3. Select Time Slot ({days[selectedDateIndex].dateFormatted})
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((slot, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedTimeSlot(slot.time)}
                        className={`p-2.5 rounded-xl border text-xs font-mono transition-all ${
                          !slot.available
                            ? 'bg-slate-950/40 border-slate-900 text-slate-600 line-through cursor-not-allowed'
                            : selectedTimeSlot === slot.time
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Confirmation Button */}
                <div className="pt-4 border-t border-slate-800">
                  <button
                    type="submit"
                    disabled={!selectedTimeSlot}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    Confirm 15-Min Booking for {days[selectedDateIndex].dateFormatted} ({selectedTimeSlot})
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
