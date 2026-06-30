import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Bookmark, CheckCircle, Clock, Info, CloudRain, Cloud, Plus } from 'lucide-react';
import { getMonthDays, calculateHours } from '../utils/helpers';
import { LogEntry } from '../types';

interface LogProps {
  monthOffset: number;
  setMonthOffset: React.Dispatch<React.SetStateAction<number>>;
  handleDayClick: (date: Date) => void;
  getLog: (date: Date) => LogEntry | undefined;
  hasNote: (date: Date) => boolean;
}

export const Log = ({ 
  monthOffset, 
  setMonthOffset, 
  handleDayClick, 
  getLog, 
  hasNote 
}: LogProps) => {
  const currentMonthDate = new Date();
  currentMonthDate.setMonth(currentMonthDate.getMonth() + monthOffset);
  const currentMonthDays = getMonthDays(currentMonthDate.getFullYear(), currentMonthDate.getMonth());

  return (
    <motion.div 
      key="log"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="py-6 space-y-6"
    >
      <div className="flex justify-center items-center px-2">
        <div className="flex bg-surface-container rounded-full p-1 shadow-sm">
          <button onClick={() => setMonthOffset(prev => prev - 1)} className="p-2 hover:bg-white rounded-full transition-all"><ChevronLeft size={20} /></button>
          <span className="px-4 py-2 font-bold min-w-[120px] text-center">
            {currentMonthDate.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
          </span>
          <button onClick={() => setMonthOffset(prev => prev + 1)} className="p-2 hover:bg-white rounded-full transition-all"><ChevronRight size={20} /></button>
        </div>
      </div>

      {/* Monthly Calendar Grid */}
      <section className="bg-white rounded-[2.2rem] p-4 shadow-sm border border-surface-variant">
        <div className="space-y-3">
          {(() => {
            const weeks: Date[][] = [];
            for (let i = 0; i < currentMonthDays.length; i += 7) {
              weeks.push(currentMonthDays.slice(i, i + 7));
            }

            const isHolidayOrPrefestivo = (day: Date) => {
              const d = day.getDate();
              const m = day.getMonth(); // 0-11
              const dayOfWeek = day.getDay(); // 0 = Sunday, 6 = Saturday
              
              if (dayOfWeek === 0 || dayOfWeek === 6) return true;
              
              // Italian National Holidays
              if (d === 1 && m === 0) return true; // Capodanno
              if (d === 6 && m === 0) return true; // Epifania
              if (d === 25 && m === 3) return true; // Liberazione
              if (d === 1 && m === 4) return true; // Festa del Lavoro
              if (d === 2 && m === 5) return true; // Festa della Repubblica
              if (d === 15 && m === 7) return true; // Ferragosto
              if (d === 1 && m === 10) return true; // Ognissanti
              if (d === 8 && m === 11) return true; // Immacolata
              if (d === 25 && m === 11) return true; // Natale
              if (d === 26 && m === 11) return true; // S. Stefano

              // Prefestivi Specificati o date di ponte note
              if (d === 26 && m === 3) return true; // 26 Aprile (Festa ponte)
              if (d === 1 && m === 5) return true; // 1 Giugno (Prefestivo)
              if (d === 14 && m === 7) return true; // 14 Agosto (Prefestivo)
              if (d === 24 && m === 11) return true; // Vigilia Natale
              if (d === 31 && m === 11) return true; // Capodanno

              return false;
            };

            const getSpecialReason = (day: Date) => {
              const d = day.getDate();
              const m = day.getMonth();
              const dayOfWeek = day.getDay();
              
              if (d === 25 && m === 3) return "Liberazione";
              if (d === 1 && m === 4) return "Lavoro";
              if (d === 2 && m === 5) return "Repubblica";
              if (d === 1 && m === 5) return "Prefestivo";
              if (d === 15 && m === 7) return "Ferragosto";

              if (dayOfWeek === 0) return "Domenica";
              if (dayOfWeek === 6) return "Sabato";
              
              return "Festivo";
            };

            const getDayLabel = (day: Date) => {
              const dayOfWeek = day.getDay();
              const d = day.getDate();
              const m = day.getMonth();

              // Custom quick labels to make them fit beautifully
              if (d === 25 && m === 3) return "25 APR";
              if (d === 1 && m === 4) return "1 MAG";
              if (d === 2 && m === 5) return "2 GIU";
              if (d === 1 && m === 5) return "1 GIU";
              if (d === 15 && m === 7) return "15 AGO";
              
              const dayNames = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
              return dayNames[dayOfWeek].toUpperCase();
            };

            const renderSpecialCard = (day: Date, isVeryCramped: boolean) => {
              const isToday = day.toDateString() === new Date().toDateString();
              const isCurrentMonth = day.getMonth() === currentMonthDate.getMonth();
              const log = getLog(day);
              const notePresent = hasNote(day);

              if (!isCurrentMonth) {
                return (
                  <div key={day.toISOString()} className={`flex-1 ${isVeryCramped ? 'min-w-[36px] min-[365px]:min-w-[42px]' : 'min-w-[50px]'} aspect-[3/4.2] sm:aspect-square flex flex-col items-center justify-center rounded-[1.2rem] sm:rounded-[1.6rem] bg-slate-50/10 border border-slate-100/30 opacity-15 pointer-events-none`}>
                    <span className="text-xs font-bold text-slate-300">{day.getDate()}</span>
                  </div>
                );
              }

              const isPaid = log?.isPaid;
              const isWorked = log?.isWorked;
              const isRainedOut = log?.isRainedOut;
              const isSick = log?.isSick;

              if (isSick) {
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => handleDayClick(day)}
                    className={`flex-1 ${isVeryCramped ? 'min-w-[36px] min-[365px]:min-w-[42px]' : 'min-w-[50px]'} aspect-[3/4.2] sm:aspect-square flex flex-col items-center justify-between ${isVeryCramped ? 'py-1 px-0.5' : 'py-2 px-1.5'} rounded-[1.2rem] sm:rounded-[1.6rem] transition-all relative overflow-hidden group active:scale-95 duration-150 bg-gradient-to-br from-slate-50 to-red-200 hover:from-slate-100 hover:to-red-300 text-red-950 border-2 border-red-400 shadow-md shadow-red-200/30`}
                  >
                    {/* Note marker */}
                    {notePresent && (
                      <div className={`absolute ${isVeryCramped ? 'top-1 right-1' : 'top-2 right-2'} text-red-800 z-10`}>
                        <Bookmark size={isVeryCramped ? 10 : 13} fill="currentColor" fillOpacity={0.4} className="drop-shadow-sm" />
                      </div>
                    )}

                    {/* Date Block */}
                    <div className="flex flex-col items-center justify-center pt-0.5 z-10">
                      <span className={`${isVeryCramped ? 'text-[13px] min-[365px]:text-[15px]' : 'text-[16px]'} sm:text-[18px] font-black tracking-tight leading-none text-red-950`}>
                        {day.getDate()}
                      </span>
                      <span className={`${isVeryCramped ? 'text-[7.5px] min-[365px]:text-[8.5px]' : 'text-[9.5px]'} font-black uppercase text-red-600/80`}>
                        {getDayLabel(day)}
                      </span>
                    </div>

                    {/* Red Cross Icon filling the card nicely */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none pt-6 opacity-45">
                      <Plus className="w-4/5 h-4/5 max-w-[42px] max-h-[42px] text-red-600 drop-shadow-sm" strokeWidth={5} />
                    </div>
                  </button>
                );
              }

              if (isRainedOut) {
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => handleDayClick(day)}
                    className={`flex-1 ${isVeryCramped ? 'min-w-[36px] min-[365px]:min-w-[42px]' : 'min-w-[50px]'} aspect-[3/4.2] sm:aspect-square flex flex-col items-center justify-between ${isVeryCramped ? 'py-1 px-0.5' : 'py-2 px-1.5'} rounded-[1.2rem] sm:rounded-[1.6rem] transition-all relative overflow-hidden group active:scale-95 duration-150 bg-gradient-to-br from-blue-50 to-sky-200 hover:from-blue-100 text-blue-900 border-2 border-blue-400 shadow-md shadow-blue-200/40`}
                  >
                    {/* Note marker */}
                    {notePresent && (
                      <div className={`absolute ${isVeryCramped ? 'top-1 right-1' : 'top-2 right-2'} text-blue-700 z-10`}>
                        <Bookmark size={isVeryCramped ? 10 : 13} fill="currentColor" fillOpacity={0.4} className="drop-shadow-sm" />
                      </div>
                    )}

                    {/* Date Block */}
                    <div className="flex flex-col items-center justify-center pt-0.5 z-10">
                      <span className={`${isVeryCramped ? 'text-[13px] min-[365px]:text-[15px]' : 'text-[16px]'} sm:text-[18px] font-black tracking-tight leading-none text-blue-900`}>
                        {day.getDate()}
                      </span>
                      <span className={`${isVeryCramped ? 'text-[7.5px] min-[365px]:text-[8.5px]' : 'text-[9.5px]'} font-black uppercase text-blue-600/70`}>
                        {getDayLabel(day)}
                      </span>
                    </div>

                    {/* Rain Cloud Icon filling the card nicely */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none pt-6 opacity-45">
                      <Cloud className="w-4/5 h-4/5 max-w-[42px] max-h-[42px] text-blue-600/85 drop-shadow-sm" />
                    </div>
                  </button>
                );
              }

              const hours = log ? calculateHours(log.start, log.end) : 0;
              const m = day.getMonth(); // 4 = May, 5 = June
              const dNum = day.getDate();
              const isRetro = (m === 4 || m === 5) && !(m === 4 && (dNum === 1 || dNum === 2 || dNum === 3));
              const earnings = isRainedOut ? 0 : (log?.customAmount !== undefined ? log.customAmount : (isRetro && isWorked ? hours * 10 : 50));

              let hoursBanner = null;
              if (isWorked && isRetro) {
                hoursBanner = (
                  <div className={`mt-0.5 px-1 py-0.5 rounded-full text-[9px] font-black flex items-center justify-center gap-0.5 shadow-sm border ${
                    isToday 
                      ? 'bg-white/20 text-white border-white/30' 
                      : isPaid 
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                        : 'bg-amber-100 text-amber-850 border-amber-200'
                  }`}>
                    <span>{hours.toFixed(1)}h</span>
                  </div>
                );
              }

              let cardStyle = "";
              let statusText = "Turno";
              let badgeIcon = null;
              let earnedText = "";

              const holidayOrPrefestivo = isHolidayOrPrefestivo(day);
              const holidayReason = getSpecialReason(day);

              if (isWorked) {
                if (isPaid) {
                  cardStyle = "bg-gradient-to-br from-emerald-50 to-teal-100 hover:from-emerald-100/80 text-emerald-800 border-2 border-emerald-300 shadow-md shadow-emerald-250/10";
                  statusText = "Saldato";
                  badgeIcon = <CheckCircle size={isVeryCramped ? 12 : 15} className="text-emerald-600 fill-white" />;
                  earnedText = `€${earnings.toFixed(0)}`;
                } else {
                  cardStyle = "bg-gradient-to-br from-amber-50 to-orange-100 hover:from-amber-100/90 text-amber-850 border-2 border-amber-300 shadow-md shadow-amber-250/20 ring-1 ring-amber-300/30";
                  statusText = "Da Pagare";
                  badgeIcon = <Clock size={isVeryCramped ? 12 : 15} className="text-amber-600" />;
                  earnedText = `€${earnings.toFixed(0)}`;
                }
              } else {
                if (holidayOrPrefestivo) {
                  const isSunOrSat = day.getDay() === 0 || day.getDay() === 6;
                  if (isSunOrSat) {
                    cardStyle = "bg-gradient-to-br from-indigo-50/40 to-sky-50/65 hover:from-indigo-100/50 text-slate-800 border-2 border-indigo-100/80 shadow-sm";
                    statusText = "Turno";
                  } else {
                    cardStyle = "bg-gradient-to-br from-rose-50/40 to-amber-50/50 hover:from-rose-100/50 text-rose-900 border-2 border-rose-150/80 shadow-sm";
                    statusText = holidayReason;
                  }
                } else {
                  cardStyle = "bg-gradient-to-br from-indigo-50/20 to-sky-50/30 hover:from-indigo-100/20 text-slate-800 border border-slate-200/50 shadow-sm";
                  statusText = "Turno";
                }
                badgeIcon = null;
                earnedText = "";
              }

              if (isToday) {
                cardStyle = "bg-gradient-to-br from-indigo-500 to-primary text-white border-2 border-indigo-400 shadow-xl shadow-indigo-600/15";
                statusText = "Oggi";
                earnedText = isWorked ? `€${earnings.toFixed(0)}` : "Oggi";
              }

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleDayClick(day)}
                  className={`flex-1 ${isVeryCramped ? 'min-w-[36px] min-[365px]:min-w-[42px]' : 'min-w-[50px]'} aspect-[3/4.2] sm:aspect-square flex flex-col items-center justify-between ${isVeryCramped ? 'py-1 px-0.5' : 'py-2 px-1.5'} rounded-[1.2rem] sm:rounded-[1.6rem] transition-all relative group active:scale-95 duration-150 ${cardStyle}`}
                >
                  {/* Note marker */}
                  {notePresent && (
                    <div className={`absolute ${isVeryCramped ? 'top-1 right-1' : 'top-2 right-2'} ${isToday ? 'text-white' : 'text-primary'}`}>
                      <Bookmark size={isVeryCramped ? 10 : 13} fill="currentColor" fillOpacity={isToday ? 0.4 : 0.25} className="drop-shadow-sm" />
                    </div>
                  )}

                  {/* Date Block */}
                  <div className="flex flex-col items-center justify-center pt-0.5">
                    <span className={`${isVeryCramped ? 'text-[13px] min-[365px]:text-[15px]' : 'text-[16px]'} sm:text-[18px] font-black tracking-tight leading-none ${isToday ? 'text-white' : 'text-slate-800'}`}>
                      {day.getDate()}
                    </span>
                    <span className={`${isVeryCramped ? 'text-[7.5px] min-[365px]:text-[8.5px]' : 'text-[9.5px]'} font-black uppercase ${isToday ? 'text-white/60' : 'text-slate-400'}`}>
                      {getDayLabel(day)}
                    </span>
                  </div>

                  {/* Status Indicator */}
                  <div className="flex flex-col items-center justify-center pb-0.5 gap-0.5">
                    {badgeIcon && <div className="mb-0.5">{badgeIcon}</div>}
                    {hoursBanner ? (
                      hoursBanner
                    ) : (
                      <span className={`${isVeryCramped ? 'text-[7px] min-[365px]:text-[8px] max-w-[38px] min-[365px]:max-w-[45px]' : 'text-[8.5px] max-w-[51px]'} font-extrabold uppercase tracking-tight text-center truncate ${isToday ? 'text-white' : 'text-slate-600'}`}>
                        {earnedText || statusText}
                      </span>
                    )}
                  </div>
                </button>
              );
            };

            interface WeekChunk {
              type: 'quiet-group' | 'special-card';
              days: Date[];
            }

            const buildWeekChunks = (weekDays: Date[]) => {
              const chunks: WeekChunk[] = [];
              let currentGroup: Date[] = [];

              weekDays.forEach((day) => {
                const log = getLog(day);
                const isSpecial = isHolidayOrPrefestivo(day) || log?.isWorked || log?.isRainedOut || log?.isSick;

                if (isSpecial) {
                  if (currentGroup.length > 0) {
                    chunks.push({ type: 'quiet-group', days: currentGroup });
                    currentGroup = [];
                  }
                  chunks.push({ type: 'special-card', days: [day] });
                } else {
                  currentGroup.push(day);
                }
              });

              if (currentGroup.length > 0) {
                chunks.push({ type: 'quiet-group', days: currentGroup });
              }

              return chunks;
            };

            return weeks.map((week, weekIdx) => {
              const chunks = buildWeekChunks(week);
              const specialCardsCount = chunks.filter(c => c.type === 'special-card').length;
              const isVeryCramped = specialCardsCount > 2;

              return (
                <div key={weekIdx} className={`flex items-stretch ${isVeryCramped ? 'gap-1' : 'gap-1.5 sm:gap-2'} w-full`}>
                  {chunks.map((chunk, chunkIdx) => {
                    if (chunk.type === 'quiet-group') {
                      const groupGrow = isVeryCramped 
                        ? Math.max(0.6, chunk.days.length * 0.45) 
                        : Math.max(1, chunk.days.length * 0.85);
                      return (
                        <div 
                          key={chunkIdx}
                          style={{ flexGrow: groupGrow, flexBasis: 0 }}
                          className={`flex items-center justify-around bg-slate-50/50 border border-slate-100 ${isVeryCramped ? 'p-0.5 rounded-[1.2rem]' : 'p-1 rounded-[1.6rem]'} relative shadow-sm`}
                        >
                          {chunk.days.map((day, dIdx) => {
                            const isToday = day.toDateString() === new Date().toDateString();
                            const isCurrentMonth = day.getMonth() === currentMonthDate.getMonth();
                            const log = getLog(day);
                            const notePresent = hasNote(day);
                            
                            let btnStyle = "bg-white border border-slate-100 hover:bg-slate-100 text-slate-700";
                            const btnSizeClass = isVeryCramped 
                              ? "w-6 h-6 min-[360px]:w-[26px] min-[360px]:h-[26px]" 
                              : "w-7 h-7 min-[360px]:w-8 min-[360px]:h-8";
                            let textStyle = `font-extrabold ${isVeryCramped ? 'text-[9.5px]' : 'text-xs sm:text-sm'}`;
                            
                            if (!isCurrentMonth) {
                              btnStyle = "bg-transparent text-slate-300 pointer-events-none opacity-20";
                            } else if (isToday) {
                              btnStyle = "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-md shadow-indigo-100 ring-2 ring-indigo-300";
                            } else if (log?.isSick) {
                              btnStyle = "bg-red-50/60 border border-red-200 text-red-700 hover:bg-red-100";
                            } else if (log?.isRainedOut) {
                              btnStyle = "bg-sky-50 border border-sky-100 text-sky-600 hover:bg-sky-100";
                            } else if (log?.isWorked) {
                              if (log.isPaid) {
                                btnStyle = "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100";
                              } else {
                                btnStyle = "bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100";
                              }
                            }

                            return (
                              <button
                                key={dIdx}
                                onClick={() => handleDayClick(day)}
                                className={`${btnSizeClass} sm:w-10 sm:h-10 rounded-full flex flex-col items-center justify-center relative transition-all duration-150 active:scale-90 ${btnStyle}`}
                                title={day.toLocaleDateString('it-IT')}
                              >
                                <span className={textStyle}>{day.getDate()}</span>
                                
                                {/* Markers if worked, rained out, or has note */}
                                {isCurrentMonth && (
                                  <div className="absolute -bottom-1 flex items-center justify-center gap-0.5">
                                    {log?.isWorked && (
                                      <div className={`${isVeryCramped ? 'w-1' : 'w-1.5'} ${isVeryCramped ? 'h-1' : 'h-1.5'} rounded-full ${log.isPaid ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                    )}
                                    {notePresent && (
                                      <div className={`${isVeryCramped ? 'w-1' : 'w-1.5'} ${isVeryCramped ? 'h-1' : 'h-1.5'} rounded-full bg-indigo-500`} />
                                    )}
                                    {log?.isRainedOut && (
                                      <div className={`${isVeryCramped ? 'w-1' : 'w-1.5'} ${isVeryCramped ? 'h-1' : 'h-1.5'} rounded-full bg-sky-400`} />
                                    )}
                                    {log?.isSick && (
                                      <div className={`${isVeryCramped ? 'w-1' : 'w-1.5'} ${isVeryCramped ? 'h-1' : 'h-1.5'} rounded-full bg-red-500`} />
                                    )}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      );
                    } else {
                      const day = chunk.days[0];
                      return renderSpecialCard(day, isVeryCramped);
                    }
                  })}
                </div>
              );
            });
          })()}
        </div>
      </section>

      <div className="bg-primary/5 p-5 rounded-2xl flex gap-4 border-l-4 border-primary">
        <Info className="text-primary shrink-0" size={20} />
        <p className="text-sm italic text-primary/80 leading-relaxed">
          Tocca un giorno per modificare orari, aggiungere note o segnare come pagato.
        </p>
      </div>
    </motion.div>
  );
};
