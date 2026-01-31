import React, { useState, useRef } from 'react';

// Iconos SVG internos para máxima compatibilidad
const Icons = {
  Activity: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  ),
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
  ),
  User: ({ size = 120, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  BarChart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  ),
  Shield: ({ size = 32, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Upload: ({ size = 14 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
  ),
  X: ({ size = 12 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  ),
  Image: ({ size = 20 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
  ),
  Tv: ({ size = 18, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
  ),
  FileCode: ({ size = 16 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 13 3 3-3 3"/><path d="m15 13-3 3 3 3"/></svg>
  ),
  Loader: () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
  )
};

const App = () => {
  // Lista de jugadores proporcionada
  const PLAYERS_LIST = [
    { name: 'COURTOIS', number: '1' },
    { name: 'LUNIN', number: '13' },
    { name: 'CARVAJAL', number: '2' },
    { name: 'MILITAO', number: '3' },
    { name: 'ALABA', number: '4' },
    { name: 'TRENT', number: '12' },
    { name: 'ASENCIO', number: '17' },
    { name: 'FRAN GARCÍA', number: '20' },
    { name: 'RÜDIGER', number: '22' },
    { name: 'MENDY', number: '23' },
    { name: 'HUIJSEN', number: '24' },
    { name: 'BELLINGHAM', number: '5' },
    { name: 'CAMAVINGA', number: '6' },
    { name: 'VALVERDE', number: '8' },
    { name: 'TCHOUAMENI', number: '14' },
    { name: 'ARDA GÜLER', number: '15' },
    { name: 'CEBALLOS', number: '19' },
    { name: 'VINI JR', number: '7' },
    { name: 'MBAPPÉ', number: '9' },
    { name: 'RODRYGO', number: '11' },
    { name: 'GONZALO', number: '16' },
    { name: 'BRAHIM', number: '21' },
    { name: 'MASTANTUONO', number: '30' }
  ];

  const STATS_TEMPLATES = {
    DELANTERO: ['GOLES', 'ASISTENCIAS', 'PRECISIÓN PASES', 'TOQUES', 'REMATES', 'PASES CLAVE', 'REGATES REALIZADOS', 'DUELOS', 'RECUPERACIONES'],
    MEDIOCENTRO: ['GOLES', 'ASISTENCIAS', 'PRECISIÓN PASES', 'TOQUES', 'REMATES', 'PASES TERCIO FINAL', 'DUELOS GANADOS', 'INTERCEPCIONES', 'RECUPERACIONES'],
    DEFENSA: ['GOLES', 'ASISTENCIAS', 'PRECISIÓN PASES', 'TOQUES', 'ACCIONES DEFENSIVAS', 'DESPEJES', 'DUELOS GANADOS', 'INTERCEPCIONES', 'RECUPERACIONES'],
    PORTERO: ['PARADAS', 'PARADAS EN EL ÁREA', 'GOLES EN CONTRA', 'PRECISIÓN PASES', 'TOQUES', 'ESTIRADAS', 'LANZAMIENTOS', 'RECUPERACIONES']
  };

  const [playerData, setPlayerData] = useState({
    name: 'ARDA GÜLER',
    team: 'REAL MADRID',
    number: '15',
    position: 'MEDIOCENTRO',
    stats: STATS_TEMPLATES.MEDIOCENTRO.map(label => ({ label, value: '0' })),
    accentColor: '#001a4f',
    secondaryColor: '#FEBE10',
    statsBgColor: '#ffffff',
  });

  const [heatMapImage, setHeatMapImage] = useState(null);
  const [playerImage, setPlayerImage] = useState(null);
  const [team1Logo, setTeam1Logo] = useState(null);
  const [team2Logo, setTeam2Logo] = useState(null);
  const [brandIcon, setBrandIcon] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const playerFileInputRef = useRef(null);
  const team1FileInputRef = useRef(null);
  const team2FileInputRef = useRef(null);
  const brandFileInputRef = useRef(null);
  const heatMapFileInputRef = useRef(null);
  const xmlFileInputRef = useRef(null);

  const handleStatChange = (index, newValue) => {
    const newStats = [...playerData.stats];
    newStats[index].value = newValue;
    setPlayerData({ ...playerData, stats: newStats });
  };

  const handlePlayerSelect = (e) => {
    const selectedValue = e.target.value;
    if (selectedValue === "") return;
    
    const player = PLAYERS_LIST.find(p => p.name === selectedValue);
    if (player) {
      setPlayerData(prev => ({
        ...prev,
        name: player.name,
        number: player.number
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'position') {
      setPlayerData(prev => ({ 
        ...prev, 
        position: value,
        stats: STATS_TEMPLATES[value].map(label => ({ label, value: '0' }))
      }));
    } else {
      setPlayerData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (setter, inputRef) => {
    setter(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  // Limpieza agresiva de strings para comparación
  const cleanKey = (str) => {
    if (!str) return "";
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Quitar tildes
      .replace(/[^a-zA-Z0-9]/g, "")   // Quitar todo lo que no sea letra o número
      .toUpperCase();
  };

  // Lógica de búsqueda inteligente de estadísticas en el XML
  const findValueInXml = (appLabel, xmlData) => {
    const appKey = cleanKey(appLabel);
    if (xmlData[appKey] !== undefined) return xmlData[appKey];
    
    if (appKey === "PRECISIONPASES") {
      const variants = ["PRECISIONPASES", "PRECISIONPASE", "PRECISIONDELPASE", "PASESPRECISION", "PASEPRECISION"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }
    
    if (appKey === "DUELOSGANADOS" || appKey === "DUELOS") {
      const variants = ["DUELOSGANADOS", "DUELOS", "DUELS"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }

    if (appKey === "REGATESREALIZADOS" || appKey === "REGATES") {
      const variants = ["REGATESREALIZADOS", "REGATES", "DRIBBLES"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }

    if (appKey === "PARADASENELAREA") {
      const variants = ["PARADASAREA", "PARADASENAREA", "SAVESINSIDEBOX"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }

    if (appKey === "GOLESENCONTRA") {
      const variants = ["GOLESCONTRA", "GOLESENCONTRA", "GA", "GOALSAGAINST"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }

    if (appKey === "ESTIRADAS") {
      const variants = ["ESTIRADA", "ESTIRADAS"];
      for (let v of variants) if (xmlData[v] !== undefined) return xmlData[v];
    }
    
    return undefined;
  };

  const handleXmlImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(event.target.result, "text/xml");
        const root = xmlDoc.getElementsByTagName("estadisticas_jugador")[0];
        
        if (!root) throw new Error("Falta la etiqueta <estadisticas_jugador>");

        const xmlValues = {};
        const children = root.children;
        for (let i = 0; i < children.length; i++) {
          const tag = children[i].tagName;
          xmlValues[cleanKey(tag)] = children[i].textContent.trim();
        }

        const updatedStats = playerData.stats.map(stat => {
          const foundValue = findValueInXml(stat.label, xmlValues);
          return {
            ...stat,
            value: foundValue !== undefined ? foundValue : stat.value
          };
        });

        setPlayerData(prev => ({ ...prev, stats: updatedStats }));
      } catch (err) {
        console.error(err);
        alert("Error al procesar el XML: " + err.message);
      } finally {
        if (xmlFileInputRef.current) xmlFileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const exportarComoPNG = async () => {
    const node = document.getElementById('stat-card');
    if (!node || isExporting) return;
    setIsExporting(true);
    try {
      if (!window.htmlToImage) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      await document.fonts.ready;
      await new Promise(r => setTimeout(r, 400));
      const dataUrl = await window.htmlToImage.toPng(node, {
        quality: 1, pixelRatio: 3, width: 850, height: 480, cacheBust: true,
      });
      const link = document.createElement('a');
      link.download = `FICHA_${playerData.name.trim().replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Error exportación:", error);
      alert("Error al generar la imagen.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans flex flex-col items-center text-slate-900">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* PANEL DE CONTROL */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg border border-slate-300 overflow-y-auto max-h-[90vh]">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-4 text-slate-800">
            <Icons.Activity /> Editor de Ficha
          </h2>
          
          <div className="space-y-6">
            <div className="space-y-4">
              {/* Nuevo Selector de Jugadores */}
              <div>
                <label className="text-xs font-bold text-blue-600 uppercase">Seleccionar Jugador</label>
                <select 
                  onChange={handlePlayerSelect} 
                  className="w-full p-2 bg-blue-50 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                  value={playerData.name}
                >
                  <option value="">-- Elige un jugador --</option>
                  {PLAYERS_LIST.map((p, idx) => (
                    <option key={idx} value={p.name}>{p.name} - {p.number}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Nombre Manual</label>
                <input type="text" name="name" value={playerData.name} onChange={handleInputChange} className="w-full p-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase">Dorsal</label>
                  <input type="text" name="number" value={playerData.number} onChange={handleInputChange} className="w-full p-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase">Posición</label>
                  <select name="position" value={playerData.position} onChange={handleInputChange} className="w-full p-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm">
                    <option value="DELANTERO">Delantero</option>
                    <option value="MEDIOCENTRO">Mediocentro</option>
                    <option value="DEFENSA">Defensa</option>
                    <option value="PORTERO">Portero</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Azul</label>
                  <input type="color" name="accentColor" value={playerData.accentColor} onChange={handleInputChange} className="w-full h-8 rounded cursor-pointer border-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Oro</label>
                  <input type="color" name="secondaryColor" value={playerData.secondaryColor} onChange={handleInputChange} className="w-full h-8 rounded cursor-pointer border-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Stats</label>
                  <input type="color" name="statsBgColor" value={playerData.statsBgColor} onChange={handleInputChange} className="w-full h-8 rounded cursor-pointer border-none shadow-sm" />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <label className="text-xs font-bold text-slate-500 uppercase block">Multimedia</label>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-3 bg-blue-50/50 rounded-xl border border-dashed border-blue-200">
                   {!playerImage ? (
                    <button onClick={() => playerFileInputRef.current.click()} className="w-full py-2 bg-white border rounded text-slate-400 text-xs flex items-center justify-center gap-2"><Icons.Image size={16} /> Foto Jugador</button>
                  ) : (
                    <div className="relative h-16">
                      <img src={playerImage} className="w-full h-full object-cover rounded-lg" alt="P" />
                      <button onClick={() => removeImage(setPlayerImage, playerFileInputRef)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><Icons.X size={12} /></button>
                    </div>
                  )}
                  <input type="file" ref={playerFileInputRef} onChange={(e) => handleFileUpload(e, setPlayerImage)} accept="image/*" className="hidden" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  {!team1Logo ? (
                    <button onClick={() => team1FileInputRef.current.click()} className="w-full py-2 bg-white border rounded text-slate-400 flex justify-center"><Icons.Upload size={14} /></button>
                  ) : (
                    <div className="relative h-12 flex justify-center">
                      <img src={team1Logo} className="h-full object-contain" alt="L" />
                      <button onClick={() => removeImage(setTeam1Logo, team1FileInputRef)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><Icons.X size={10} /></button>
                    </div>
                  )}
                  <input type="file" ref={team1FileInputRef} onChange={(e) => handleFileUpload(e, setTeam1Logo)} accept="image/*" className="hidden" />
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  {!team2Logo ? (
                    <button onClick={() => team2FileInputRef.current.click()} className="w-full py-2 bg-white border rounded text-slate-400 flex justify-center"><Icons.Upload size={14} /></button>
                  ) : (
                    <div className="relative h-12 flex justify-center">
                      <img src={team2Logo} className="h-full object-contain" alt="V" />
                      <button onClick={() => removeImage(setTeam2Logo, team2FileInputRef)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><Icons.X size={10} /></button>
                    </div>
                  )}
                  <input type="file" ref={team2FileInputRef} onChange={(e) => handleFileUpload(e, setTeam2Logo)} accept="image/*" className="hidden" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  {!brandIcon ? (
                    <button onClick={() => brandFileInputRef.current.click()} className="w-full py-2 bg-white border rounded text-slate-400 flex justify-center"><Icons.Tv size={14} /></button>
                  ) : (
                    <div className="relative h-12 flex justify-center">
                      <img src={brandIcon} className="h-full object-contain" alt="M" />
                      <button onClick={() => removeImage(setBrandIcon, brandFileInputRef)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><Icons.X size={10} /></button>
                    </div>
                  )}
                  <input type="file" ref={brandFileInputRef} onChange={(e) => handleFileUpload(e, setBrandIcon)} accept="image/*" className="hidden" />
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  {!heatMapImage ? (
                    <button onClick={() => heatMapFileInputRef.current.click()} className="w-full py-2 bg-white border rounded text-slate-400 flex justify-center"><Icons.Upload size={14} /></button>
                  ) : (
                    <div className="relative h-12 flex justify-center">
                      <img src={heatMapImage} className="h-full object-contain" alt="H" />
                      <button onClick={() => removeImage(setHeatMapImage, heatMapFileInputRef)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"><Icons.X size={10} /></button>
                    </div>
                  )}
                  <input type="file" ref={heatMapFileInputRef} onChange={(e) => handleFileUpload(e, setHeatMapImage)} accept="image/*" className="hidden" />
                </div>
              </div>
            </div>
            
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase italic">Estadísticas</label>
                <button 
                  onClick={() => xmlFileInputRef.current.click()}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition-colors"
                >
                  <Icons.FileCode size={12} /> IMPORTAR XML
                </button>
                <input type="file" ref={xmlFileInputRef} onChange={handleXmlImport} accept=".xml" className="hidden" />
              </div>

              <div className="grid grid-cols-1 gap-2">
                {playerData.stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-[9px] w-24 text-slate-400 font-bold uppercase truncate">{stat.label}</span>
                    <input type="text" value={stat.value} onChange={(e) => handleStatChange(idx, e.target.value)} className="flex-1 p-1 px-2 bg-slate-50 border rounded text-xs font-bold" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <button onClick={exportarComoPNG} disabled={isExporting} className={`w-full mt-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${isExporting ? 'bg-slate-400 cursor-not-allowed text-white' : 'bg-blue-700 hover:bg-blue-800 text-white'}`}>
            {isExporting ? <Icons.Loader /> : <Icons.Download />}
            {isExporting ? 'Generando PNG...' : 'Exportar como PNG'}
          </button>
        </div>

        {/* VISUALIZACIÓN DE LA TARJETA */}
        <div className="lg:col-span-2 flex justify-center items-center p-2">
          <div id="stat-card" className="w-[850px] h-[480px] bg-white rounded-sm shadow-2xl flex overflow-hidden relative border border-slate-100 shrink-0">
            {/* Banner Izquierdo */}
            <div style={{ backgroundColor: playerData.accentColor }} className="w-[153px] h-full relative flex flex-col items-center justify-between pt-10 pb-6 z-30 shrink-0">
              <div className="absolute top-0 right-0 w-[2px] h-full bg-white/10" />
              <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
                <h1 className="text-white text-3xl font-black tracking-tighter uppercase text-center leading-none" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', whiteSpace: 'nowrap' }}>
                  {playerData.name}
                </h1>
              </div>
              <div className="flex flex-col items-center gap-3 w-full px-2 mt-4">
                <div className="w-14 h-14 flex items-center justify-center">
                  {team1Logo ? <img src={team1Logo} className="w-full h-full object-contain" alt="L" /> : <Icons.Shield size={32} className="text-white/20" />}
                </div>
                <div className="bg-white/10 w-12 py-1 rounded-full border border-white/5 shadow-inner flex items-center justify-center">
                   <span className="text-white font-black italic text-[10px] tracking-[0.2em]">VS</span>
                </div>
                <div className="w-14 h-14 flex items-center justify-center">
                  {team2Logo ? <img src={team2Logo} className="w-full h-full object-contain" alt="V" /> : <Icons.Shield size={32} className="text-white/20" />}
                </div>
              </div>
            </div>

            {/* Zona Central */}
            <div className="flex-1 relative flex flex-col bg-slate-50 overflow-hidden shrink-0">
               <div className="flex-1 relative overflow-hidden bg-slate-300">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {playerImage ? (
                      <img src={playerImage} className="w-full h-full object-cover object-top" alt="P" />
                    ) : (
                      <Icons.User size={140} className="text-slate-400 opacity-20" />
                    )}
                  </div>
                  <div className="absolute bottom-4 left-6 z-30 flex flex-col">
                    <span className="text-white text-7xl font-black leading-none italic drop-shadow-lg">{playerData.number}</span>
                    <span className="text-white text-[10px] font-bold tracking-[0.4em] uppercase opacity-90">{playerData.position}</span>
                  </div>
               </div>

               <div className="h-[140px] bg-slate-900 flex items-center justify-between px-8 relative overflow-hidden shrink-0">
                  <div className="z-10 text-left">
                    <h3 className="text-white/40 text-[10px] font-black tracking-[0.2em] mb-1 uppercase text-left">ANÁLISIS</h3>
                    <h2 className="text-white text-lg font-black tracking-tighter italic leading-none uppercase text-left">MAPA DE CALOR</h2>
                  </div>
                  <div className="w-48 h-28 bg-[#0a2e1f] rounded-lg border border-white/10 relative overflow-hidden z-10 flex items-center justify-center shadow-inner">
                    {heatMapImage ? <img src={heatMapImage} className="w-full h-full object-contain p-1" alt="H" /> : <Icons.Upload size={14} className="text-white/10" />}
                  </div>
               </div>
            </div>

            {/* Panel Estadísticas */}
            <div style={{ backgroundColor: playerData.statsBgColor }} className="w-[255px] h-full p-8 flex flex-col z-20 transition-colors duration-300 shrink-0">
               <div className="mb-6 flex items-center gap-2 border-b-2 border-slate-900 pb-3 text-slate-900 text-left">
                  <Icons.BarChart />
                  <span className="text-xs font-black tracking-tighter uppercase">RENDIMIENTO</span>
               </div>
               <div className="flex-1 flex flex-col justify-between mb-4">
                  {playerData.stats.map((stat, i) => (
                    <div key={i} className="flex justify-between items-end border-b border-slate-100 pb-1.5 overflow-hidden">
                      <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-tight truncate mr-2">{stat.label}</span>
                      <span className="text-sm font-black text-slate-900 italic shrink-0">{stat.value}</span>
                    </div>
                  ))}
               </div>
               <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="h-6 flex items-center min-w-[24px]">
                    {brandIcon ? <img src={brandIcon} className="h-full object-contain" alt="B" /> : <Icons.Tv size={18} className="text-slate-200" />}
                  </div>
                  <span className="text-[10px] font-black text-slate-300 italic">@mkz_rm</span>
               </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-1 flex z-40">
              <div className="flex-1" style={{ backgroundColor: playerData.accentColor }} />
              <div className="flex-1" style={{ backgroundColor: playerData.secondaryColor }} />
              <div className="flex-1" style={{ backgroundColor: playerData.accentColor }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;