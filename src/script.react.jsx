import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Lock, ShieldCheck, User, Upload, Ticket, Wifi, RefreshCw } from 'lucide-react';

// --- CHANGE THIS TO YOUR OWN UNIQUE SECRET NAME ---
const NTFY_TOPIC = "badho_raffle_secret_stream_99x"; 

export default function RaffleApp() {
  // Central state stored locally but synced via live network notifications
  const [slots, setSlots] = useState(() => {
    const saved = localStorage.getItem('ntfy_raffle_slots');
    if (saved) return JSON.parse(saved);
    return Array.from({ length: 100 }, (_, i) => ({
      number: i + 1,
      status: 'available', // available, pending, confirmed
      user: null,
      screenshot: null
    }));
  });

  const [selectedNumber, setSelectedNumber] = useState(null);
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [screenshot, setScreenshot] = useState('');
  
  // Admin Panel Setup
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [winner, setWinner] = useState(null);
  const [connected, setConnected] = useState(false);

  // Sync state to local memory so your tablet remembers approvals on refresh
  useEffect(() => {
    localStorage.setItem('ntfy_raffle_slots', JSON.stringify(slots));
  }, [slots]);

  // --- NTFY REAL-TIME BACKGROUND LISTENER ---
  // This opens a live background stream tunnel directly to your tablet
  useEffect(() => {
    setConnected(true);
    const eventSource = new EventSource(`https://ntfy.sh/${NTFY_TOPIC}/json`);
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // Ignore internal ntfy system messages, only read user actions
        if (!data.tags || !data.tags.includes('raffle-action')) return;
        
        const payload = JSON.parse(data.message);
        
        if (payload.action === 'request_slot') {
          setSlots(prev => prev.map(slot => {
            if (slot.number === payload.number && slot.status === 'available') {
              return {
                ...slot,
                status: 'pending',
                user: { name: payload.name, phone: payload.phone },
                screenshot: payload.screenshot
              };
            }
            return slot;
          }));
        } else if (payload.action === 'sync_status') {
          // Syncs outside customer phones with choices the admin made
          setSlots(payload.currentSlots);
        }
      } catch (err) {
        console.error("Stream parse error", err);
      }
    };

    eventSource.onerror = () => {
      setConnected(false);
      setTimeout(() => { setConnected(true); }, 5000); // Auto reconnect if signal drops
    };

    return () => eventSource.close();
  }, []);

  // Send updates over the air to all matching running instances
  const broadcastToNetwork = async (payloadData) => {
    await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
      method: 'POST',
      headers: { 'X-Tags': 'raffle-action' },
      body: JSON.stringify(payloadData)
    });
  };

  // --- USER FORM SUBMISSION ---
  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();
    if (!username || !phone || !screenshot || !selectedNumber) return;

    // Instantly lock it on the user's screen out of caution
    setSlots(prev => prev.map(s => s.number === selectedNumber ? { ...s, status: 'pending' } : s));

    // Ship the selection, phone details, and receipt photo down the wire
    await broadcastToNetwork({
      action: 'request_slot',
      number: selectedNumber,
      name: username,
      phone: phone,
      screenshot: screenshot
    });

    alert(`Ticket #${selectedNumber} sent to admin tablet! Keep this page open.`);
    setSelectedNumber(null);
    setUsername('');
    setPhone('');
    setScreenshot('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setScreenshot(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // --- ADMIN OPERATIONS ---
  const handleApprove = async (number) => {
    const updated = slots.map(slot => 
      slot.number === number ? { ...slot, status: 'confirmed' } : slot
    );
    setSlots(updated);
    // Broadcast the new master grid layout to everyone else's phone instantly
    await broadcastToNetwork({ action: 'sync_status', currentSlots: updated });
  };

  const handleDecline = async (number) => {
    if (window.confirm(`Decline and free up Ticket #${number}?`)) {
      const updated = slots.map(slot => 
        slot.number === number ? { number: slot.number, status: 'available', user: null, screenshot: null } : slot
      );
      setSlots(updated);
      await broadcastToNetwork({ action: 'sync_status', currentSlots: updated });
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'badho') {
      setIsUnlocked(true);
    } else {
      alert('Wrong Admin Password!');
    }
  };

  const handleDrawWinner = () => {
    const confirmedSlots = slots.filter(s => s.status === 'confirmed');
    if (confirmedSlots.length === 0) {
      alert("No approved tickets to select a winner from!");
      return;
    }
    setWinner(confirmedSlots[Math.floor(Math.random() * confirmedSlots.length)]);
  };

  const handleResetSystem = async () => {
    if (window.confirm("CRITICAL: Erase all data and start completely fresh?")) {
      const fresh = Array.from({ length: 100 }, (_, i) => ({
        number: i + 1,
        status: 'available',
        user: null,
        screenshot: null
      }));
      setSlots(fresh);
      setWinner(null);
      await broadcastToNetwork({ action: 'sync_status', currentSlots: fresh });
    }
  };

  // Status Counters
  const availableCount = slots.filter(s => s.status === 'available').length;
  const pendingCount = slots.filter(s => s.status === 'pending').length;
  const confirmedCount = slots.filter(s => s.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-12 font-sans">
      {/* Dynamic Network Status Navbar */}
      <header className="bg-slate-800 border-b border-slate-700 p-5 shadow-lg flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2 text-indigo-400"><Ticket /> Live Raffle Business</h1>
          <div className="flex items-center gap-1.5 text-xs mt-0.5 text-slate-400">
            <span className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`}></span>
            {connected ? 'Cloud Synced Stream Active' : 'Connecting to Server...'}
          </div>
        </div>
        <button 
          onClick={() => setIsAdmin(!isAdmin)} 
          className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-indigo-700 transition"
        >
          {isAdmin ? "User Interface" : "Admin Panel Login"}
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        {winner && (
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white p-6 rounded-xl mb-6 text-center shadow-2xl border border-yellow-400 animate-fade-in">
            <h2 className="text-3xl font-black tracking-wider">🎉 WINNER DISCOVERED 🎉</h2>
            <p className="text-4xl font-extrabold my-2 text-slate-900 bg-white inline-block px-6 py-1 rounded-xl shadow-inner">Ticket #{winner.number}</p>
            <p className="text-md font-bold mt-2">Holder: {winner.user?.name} | Phone: {winner.user?.phone}</p>
          </div>
        )}

        {/* --- FRONTEND USER VIEW --- */}
        {!isAdmin ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl shadow border border-slate-700">
              <h2 className="text-lg font-bold mb-2 text-slate-200">Choose a Number From 1 to 100</h2>
              <div className="flex gap-4 text-xs font-bold mb-4 text-slate-400">
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-slate-700 rounded"></span> Available ({availableCount})</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-amber-500 rounded"></span> Processing ({pendingCount})</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded"></span> Paid/Taken ({confirmedCount})</span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {slots.map((slot) => {
                  let design = "bg-slate-700 text-slate-200 hover:bg-indigo-500/30 cursor-pointer";
                  if (slot.status === 'pending') design = "bg-amber-500 text-slate-950 cursor-not-allowed opacity-70";
                  if (slot.status === 'confirmed') design = "bg-emerald-500 text-white cursor-not-allowed font-black shadow";
                  if (selectedNumber === slot.number) design = "bg-indigo-600 text-white ring-4 ring-indigo-400";

                  return (
                    <button
                      key={slot.number}
                      disabled={slot.status !== 'available'}
                      onClick={() => setSelectedNumber(slot.number)}
                      className={`h-11 font-bold text-sm rounded-lg transition-all ${design}`}
                    >
                      {slot.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Application Checkout Panel */}
            <div className="bg-slate-800 p-6 rounded-xl shadow border border-slate-700 h-fit">
              {selectedNumber ? (
                <form onSubmit={handlePurchaseSubmit} className="space-y-4">
                  <h3 className="text-md font-bold text-indigo-400 border-b border-slate-700 pb-2">Booking Flow: Ticket #{selectedNumber}</h3>
                  <div>
                    <label className="block text-xs font-bold mb-1 text-slate-400">Your Full Name</label>
                    <input type="text" required value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded text-sm outline-none focus:border-indigo-500 text-white"/>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1 text-slate-400">Telegram / Phone Number</label>
                    <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded text-sm outline-none focus:border-indigo-500 text-white"/>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1 text-slate-400 flex items-center gap-1"><Upload className="w-3 h-3"/> Payment Receipt Image</label>
                    <input type="file" accept="image/*" required onChange={handleFileChange} className="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-slate-700 file:text-white file:font-bold cursor-pointer"/>
                  </div>
                  {screenshot && (
                    <div className="border border-slate-700 rounded p-1 bg-slate-900">
                      <img src={screenshot} alt="Receipt Preview" className="max-h-24 mx-auto object-contain rounded" />
                    </div>
                  )}
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded font-bold text-sm shadow transition">Submit to Admin Screen</button>
                </form>
              ) : (
                <div className="text-center py-12 text-slate-500 text-sm">
                  <Ticket className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  Tap any available number box on the left grid matrix to open ticket submission.
                </div>
              )}
            </div>
          </div>
        ) : (
          
          // --- FRONTEND REAL-TIME ADMIN CONTROL HUB ---
          <div className="bg-slate-800 p-6 rounded-xl shadow border border-slate-700">
            {!isUnlocked ? (
              <form onSubmit={handleAdminLogin} className="max-w-sm mx-auto space-y-3 p-6 border border-slate-700 rounded-lg bg-slate-900 text-center">
                <Lock className="w-8 h-8 text-rose-500 mx-auto animate-pulse" />
                <h3 className="font-bold text-slate-200">Terminal Security Gate</h3>
                <input 
                  type="password" 
                  placeholder="Enter secret code..." 
                  value={adminPassword} 
                  onChange={e => setAdminPassword(e.target.value)} 
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded text-center text-sm text-white"
                />
                <button type="submit" className="w-full bg-rose-600 text-white p-2 rounded text-sm font-bold hover:bg-rose-700 transition">Unlock Terminal</button>
              </form>
            ) : (
              <div>
                <div className="flex flex-col sm:flex-row justify-between border-b border-slate-700 pb-4 mb-4 gap-4 items-center">
                  <div>
                    <h2 className="text-xl font-black text-rose-500 flex items-center gap-2"><ShieldCheck /> Admin Monitor Matrix</h2>
                    <p className="text-xs text-slate-400">Intercepting incoming transfers over the air</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleDrawWinner} className="bg-yellow-500 text-slate-950 text-xs font-black px-4 py-2 rounded shadow hover:bg-yellow-600 transition">🎰 Run Lucky Draw</button>
                    <button onClick={handleResetSystem} className="bg-slate-700 text-slate-300 text-xs font-bold px-3 py-2 rounded hover:bg-rose-900 hover:text-white transition">Wipe System Memory</button>
                  </div>
                </div>

                {/* Queue Loop Monitor */}
                <h3 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wider">Unverified Submissions Queue ({pendingCount})</h3>
                {pendingCount === 0 ? (
                  <p className="text-center py-12 text-slate-500 border border-dashed border-slate-700 rounded-lg text-sm">No incoming payments require review right now.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {slots.filter(s => s.status === 'pending' && s.user).map(slot => (
                      <div key={slot.number} className="border border-amber-500/30 bg-slate-900 p-4 rounded-lg flex flex-col justify-between shadow-md">
                        <div>
                          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                            <span className="bg-indigo-600 text-white font-black text-xs px-2.5 py-1 rounded-full">Ticket #{slot.number}</span>
                            <span className="text-xs text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded">Verifying Receipt</span>
                          </div>
                          <div className="text-xs space-y-1 mb-3 text-slate-300">
                            <p><strong className="text-slate-400">User:</strong> {slot.user?.name}</p>
                            <p><strong className="text-slate-400">Contact:</strong> {slot.user?.phone}</p>
                          </div>
                          {slot.screenshot && (
                            <img src={slot.screenshot} alt="Receipt payload" className="max-h-40 w-full object-contain bg-slate-950 rounded border border-slate-800 mb-3 cursor-zoom-in" onClick={() => window.open(slot.screenshot)}/>
                          )}
                        </div>
                        <div className="flex gap-2 border-t border-slate-800 pt-2">
                          <button onClick={() => handleApprove(slot.number)} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded font-bold text-xs flex items-center justify-center gap-1 transition shadow"><CheckCircle className="w-3.5 h-3.5"/> Accept & Solidify</button>
                          <button onClick={() => handleDecline(slot.number)} className="flex-1 bg-slate-800 hover:bg-rose-950 text-rose-400 py-1.5 rounded font-bold text-xs flex items-center justify-center gap-1 border border-slate-700 transition"><XCircle className="w-3.5 h-3.5"/> Reject Request</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
