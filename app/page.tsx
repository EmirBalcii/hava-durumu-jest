"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  
  // 💖 Kütahya modu açık mı?
  const [isKutahyaMode, setIsKutahyaMode] = useState(false);

  // 🔥 BURAYA KENDİ OPENWEATHER API ANAHTARINI YAPIŞTIR
  const API_KEY = "5b212c6abe4f236942532a9d97efd122"; 

  const getWeatherByCity = async () => {
    if (!city) return;

    // 💖 Kütahya Kontrolü
    if (city.trim().toLowerCase() === "kütahya" || city.trim().toLowerCase() === "kutahya") {
      setIsKutahyaMode(true);
    } else {
      setIsKutahyaMode(false);
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=tr`
      );
      const data = await res.json();
      
      if (res.ok) {
        setWeather(data);
        setCity(""); 
      } else {
        alert("Şehir bulunamadı: " + data.message);
        setIsKutahyaMode(false); 
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style jsx global>{`
        @keyframes heartFly {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .heart {
          position: fixed;
          bottom: -50px;
          font-size: 2rem;
          color: #ff69b4;
          animation: heartFly linear infinite;
          z-index: 10;
          pointer-events: none;
        }
      `}</style>

      {isKutahyaMode && (
        <div className="fixed inset-0 z-0 opacity-100 transition-opacity duration-1000">
          <Image 
            src="/irmak.jpg" 
            alt="Sevgili"
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {isKutahyaMode && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <span 
              key={i} 
              className="heart"
              style={{
                left: `${Math.random() * 100}vw`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 1.5 + 1}rem`
              }}
            >
              ❤️
            </span>
          ))}
        </div>
      )}

      <div className={`relative z-20 flex flex-col items-center justify-center min-h-screen p-4 font-sans transition-colors duration-1000 ${isKutahyaMode ? 'bg-pink-950/80' : 'bg-slate-900'}`}>
        <h1 className={`text-4xl font-extrabold mb-8 ${isKutahyaMode ? 'text-pink-200' : 'text-blue-400'}`}>
          🌤️ {isKutahyaMode ? 'Aşk Durumu' : 'Hava Durumu'}
        </h1>

        <div className="flex gap-2 mb-10 w-full max-w-md">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeatherByCity()}
            placeholder="Şehir ismi yazın..."
            className={`p-3 rounded-lg border w-full focus:outline-none focus:ring-2 text-white transition-colors ${isKutahyaMode ? 'bg-pink-900 border-pink-700 focus:ring-pink-500' : 'bg-slate-800 border-slate-700 focus:ring-blue-500'}`}
          />
          <button
            onClick={getWeatherByCity}
            className={`px-6 py-3 rounded-lg font-bold transition-all shadow-lg ${isKutahyaMode ? 'bg-pink-600 hover:bg-pink-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            Ara
          </button>
        </div>

        {loading && <p className={`animate-pulse mb-4 ${isKutahyaMode ? 'text-pink-300' : 'text-blue-400'}`}>Veriler güncelleniyor...</p>}

        {!loading && weather && (
          <div className={`p-8 rounded-3xl shadow-2xl border text-center w-full max-w-sm transition-all hover:scale-105 ${isKutahyaMode ? 'bg-pink-900/90 border-pink-700' : 'bg-slate-800 border-slate-700'}`}>
            <h2 className="text-2xl font-bold tracking-tight">
              {weather.name}, {weather.sys?.country}
            </h2>
            
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              className="mx-auto w-32 h-32"
              alt="hava durumu ikonu"
            />
            
            <p className="text-6xl font-black mb-2">
              {Math.round(weather.main.temp)}°C
            </p>
            
            <p className={`capitalize text-lg font-medium italic ${isKutahyaMode ? 'text-pink-300' : 'text-slate-400'}`}>
              {weather.weather[0].description}
            </p>

            {isKutahyaMode && (
              <p className="mt-4 text-pink-200 font-bold animate-pulse">
                "Hava nasıl olursa olsun, benim güneşim sensin! ❤️"
              </p>
            )}
            
            <div className={`grid grid-cols-2 gap-4 mt-8 pt-6 border-t ${isKutahyaMode ? 'border-pink-700' : 'border-slate-700/50'}`}>
              <div className={`p-3 rounded-xl ${isKutahyaMode ? 'bg-pink-950' : 'bg-slate-900/50'}`}>
                <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">Nem</p>
                <p className="text-xl font-bold">%{weather.main.humidity}</p>
              </div>
              <div className={`p-3 rounded-xl ${isKutahyaMode ? 'bg-pink-950' : 'bg-slate-900/50'}`}>
                <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">Rüzgar</p>
                <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}

        <footer className={`mt-12 text-xs ${isKutahyaMode ? 'text-pink-500' : 'text-slate-500'}`}>
          {isKutahyaMode ? 'Sadece senin için kodlandı ❤️' : 'OpenWeather API ile hazırlanmıştır.'}
        </footer>
      </div>
    </>
  );
}