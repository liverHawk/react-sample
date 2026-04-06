const App = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        {/* Main Booking Canvas */}
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden min-h-[650px]">
          {/* Side Panel: Event Details */}
          <div className="md:col-span-4 bg-surface-container-low p-8 md:p-12 flex flex-col border-r border-transparent">
            <div className="mb-10">
              <img
                alt="Host Profile"
                className="w-16 h-16 rounded-full mb-6 object-cover shadow-sm"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcv831_OtOUanI0zcadcVp7jC3eAAFBL3WzBqWHhFZ--iyteXMRwmdOzyd88R1hzf08AyMVQAGsBZWRDx4aqqMG14SHBVEqVOFtjdM-o1rhvWnCxIGct6dfAocuAOz0tjgjRB_0PKSbWozdWtf2rydA2jFkXjtkC1h7bJeP12G8c1pg53kMnwYbBXaQejU_RLJYcWYUaMWtGdzwxIAv4HY4Olh5Pd7WI0FHV2J5J3RDrXkaQI0WJ9OucSZkfE9Ky08eVgC_hIoWFw"
              />
              <h2 className="text-on-surface-variant font-label text-xs uppercase tracking-[0.1em] mb-2">Architectural Consultation</h2>
              <h1 className="text-primary font-headline text-3xl font-extrabold tracking-tight mb-4">Initial Project Strategy Session</h1>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-on-secondary-fixed-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="schedule">schedule</span>
                  <span className="font-body text-sm font-medium">45 Minutes</span>
                </div>
                <div className="flex items-center gap-3 text-on-secondary-fixed-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="videocam">videocam</span>
                  <span className="font-body text-sm font-medium">Google Meet / Video Call</span>
                </div>
                <div className="flex items-center gap-3 text-on-secondary-fixed-variant">
                  <span className="material-symbols-outlined text-primary" data-icon="person">person</span>
                  <span className="font-body text-sm font-medium">Hosted by Julian Pierce</span>
                </div>
              </div>
            </div>
            <div className="mt-auto">
              <p className="text-on-surface-variant font-body text-sm leading-relaxed mb-6">
                Explore your architectural vision. In this session, we'll discuss your site requirements, budget alignment, and initial aesthetic directions for your project.
              </p>
              <div className="pt-6 border-t border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-xs font-label text-outline uppercase tracking-wider">Timezone: Europe/London</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area: Calendar & Selection */}
          <div className="md:col-span-8 p-8 md:p-12 overflow-y-auto">
            <div className="flex items-center justify-between mb-8 border-b border-outline-variant/10 pb-4">
              <div className="flex p-1 bg-surface-container-low rounded-xl">
                <button className="px-6 py-2 rounded-lg text-sm font-bold bg-primary text-on-primary shadow-sm transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>format_list_bulleted</span>
                  List View
                </button>
                <button className="px-6 py-2 rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                  Calendar View
                </button>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-outline">
                <span className="text-[10px] font-label font-bold uppercase tracking-widest">View Mode</span>
                <span className="material-symbols-outlined text-[20px]">settings_ethernet</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
              {/* Calendar Picker & Connection */}
              <div className="space-y-10">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-headline text-xl font-bold">Select Date</h3>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg hover:bg-surface-container transition-all text-on-surface-variant">
                        <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
                      </button>
                      <button className="p-2 rounded-lg hover:bg-surface-container transition-all text-on-surface-variant">
                        <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
                      </button>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="font-headline font-semibold text-on-surface">October 2024</span>
                  </div>
                  <div className="grid grid-cols-7 text-center mb-4">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                      <div key={day} className="text-[10px] font-label font-bold text-outline py-2 uppercase">{day}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    <div className="aspect-square"></div>
                    <div className="aspect-square"></div>
                    {[1, 2].map((date) => (
                      <button key={date} className="aspect-square rounded-full flex items-center justify-center text-sm font-medium text-outline opacity-30 cursor-not-allowed">
                        {date}
                      </button>
                    ))}
                    {[3, 4, 5, 6, 7, 8, 9, 10].map((date) => (
                      <button key={date} className="aspect-square rounded-full flex items-center justify-center text-sm font-medium text-on-surface hover:bg-primary/10 hover:text-primary transition-all">
                        {date}
                      </button>
                    ))}
                    <button className="aspect-square rounded-full bg-primary text-on-primary flex items-center justify-center text-sm font-bold shadow-sm">
                      11
                    </button>
                    {[12, 13, 14, 15, 16, 17, 18, 19].map((date) => (
                      <button key={date} className="aspect-square rounded-full flex items-center justify-center text-sm font-medium text-on-surface hover:bg-primary/10 hover:text-primary transition-all">
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calendar Connection Widget */}
                <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
                  <h4 className="font-headline font-bold text-sm mb-2">Connect your calendar</h4>
                  <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">Sign in to see your own busy slots side-by-side and avoid double-booking.</p>
                  <div className="grid grid-cols-1 gap-2">
                    <button className="flex items-center justify-center gap-3 px-4 py-2.5 bg-white border border-outline-variant/30 rounded-lg text-xs font-semibold hover:bg-surface-container transition-colors shadow-sm">
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                      </svg>
                      Sign in with Google
                    </button>
                    <button className="flex items-center justify-center gap-3 px-4 py-2.5 bg-white border border-outline-variant/30 rounded-lg text-xs font-semibold hover:bg-surface-container transition-colors shadow-sm">
                      <svg className="w-4 h-4" viewBox="0 0 23 23">
                        <path d="M11.4 0H0v11.4h11.4V0z" fill="#f25022"></path>
                        <path d="M23 0H11.6v11.4H23V0z" fill="#7fba00"></path>
                        <path d="M11.4 11.6H0V23h11.4V11.6z" fill="#00a4ef"></path>
                        <path d="M23 11.6H11.6V23H23V11.6z" fill="#ffb900"></path>
                      </svg>
                      Sign in with Microsoft
                    </button>
                  </div>
                </div>
              </div>

              {/* Time Slot & Form Area */}
              <div className="flex flex-col h-full">
                <div id="timeslot-selector">
                  <h3 className="font-headline text-xl font-bold mb-8">Friday, Oct 11</h3>
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {/* Standard Available Slot */}
                    <button className="w-full py-4 border border-primary/20 rounded-xl font-body font-semibold text-primary hover:bg-primary hover:text-on-primary transition-all duration-200">
                      09:00 AM
                    </button>

                    {/* Busy on Guest Calendar Mockup */}
                    <div className="relative group">
                      <button className="w-full py-4 border border-outline-variant/30 rounded-xl font-body font-semibold text-outline/50 bg-surface-container-low cursor-not-allowed flex flex-col items-center justify-center gap-0.5" disabled>
                        <span>10:30 AM</span>
                        <span className="text-[10px] uppercase tracking-wider font-bold text-error/70 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'wght' 700" }}>event_busy</span>
                          Busy on your calendar
                        </span>
                      </button>
                    </div>

                    {/* Selected Slot */}
                    <button className="w-full py-4 bg-surface-container-high border-2 border-primary rounded-xl font-body font-bold text-primary flex items-center justify-center gap-2">
                      01:00 PM <span className="material-symbols-outlined scale-75" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    </button>

                    <button className="w-full py-4 border border-primary/20 rounded-xl font-body font-semibold text-primary hover:bg-primary hover:text-on-primary transition-all duration-200">
                      02:30 PM
                    </button>

                    {/* Another Busy Slot */}
                    <button className="w-full py-4 border border-outline-variant/30 rounded-xl font-body font-semibold text-outline/50 bg-surface-container-low cursor-not-allowed flex flex-col items-center justify-center gap-0.5" disabled>
                      <span>04:00 PM</span>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-error/70 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'wght' 700" }}>event_busy</span>
                        Busy on your calendar
                      </span>
                    </button>
                  </div>
                </div>

                {/* Form Overlay */}
                <div className="mt-8 pt-8 border-t border-outline-variant/20" id="booking-form">
                  <h4 className="font-headline font-bold text-on-surface mb-6">Enter Details</h4>
                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label className="block text-[10px] font-label font-bold text-outline uppercase tracking-wider mb-2">Full Name</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="John Doe" type="text" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-label font-bold text-outline uppercase tracking-wider mb-2">Email Address</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="john@example.com" type="email" />
                    </div>
                    <button className="w-full py-4 bg-primary text-on-primary font-headline font-bold rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" type="submit">
                      Confirm Booking
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Component Integration */}
      <footer className="w-full border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto">
          <div className="font-inter text-xs text-slate-500 dark:text-slate-400 mb-4 md:mb-0">
            © 2024 Architect's Calendar. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="font-inter text-xs text-slate-400 dark:text-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-opacity opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
            <a className="font-inter text-xs text-slate-400 dark:text-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-opacity opacity-80 hover:opacity-100" href="#">Terms of Service</a>
            <a className="font-inter text-xs text-slate-400 dark:text-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-opacity opacity-80 hover:opacity-100" href="#">Help Center</a>
            <a className="font-inter text-xs text-slate-400 dark:text-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-opacity opacity-80 hover:opacity-100" href="#">API Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
