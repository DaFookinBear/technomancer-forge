const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('forgeUpdates',Object.freeze({
 info:()=>ipcRenderer.invoke('forge:update-info'),
 check:()=>ipcRenderer.invoke('forge:update-check'),
 download:()=>ipcRenderer.invoke('forge:update-download'),
 install:()=>ipcRenderer.invoke('forge:update-install'),
 subscribe:(callback)=>{if(typeof callback!=='function')return;ipcRenderer.on('forge:update-status',(_event,data)=>callback(data));}
}));

/* Display an indeterminate scan while checking and a real percentage while downloading. */
window.addEventListener('DOMContentLoaded', () => {
  const by = id => document.getElementById(id);
  const check = by('desktopCheckUpdate'), progress = by('desktopUpdateProgress');
  const bar = by('desktopUpdateProgressBar');
  if (!check || !progress || !bar) return;
  const percent = document.createElement('span');
  percent.id = 'desktopUpdatePercent';
  percent.setAttribute('aria-live', 'polite');
  percent.style.cssText = 'font-weight:700;color:#d7a7ff;min-width:42px;display:none';
  check.insertAdjacentElement('afterend', percent);
  const style = document.createElement('style');
  style.textContent = '@keyframes forgeUpdateScan{from{transform:translateX(-95%)}to{transform:translateX(280%)}}@media(prefers-reduced-motion:reduce){#desktopUpdateProgressBar{animation:none!important}}';
  document.head.appendChild(style);
  const reset = () => {
    progress.style.display = 'none';
    bar.style.animation = 'none';
    bar.style.transform = '';
    percent.style.display = 'none';
    percent.textContent = '';
    progress.removeAttribute('aria-valuetext');
  };
  ipcRenderer.on('forge:update-status', (_event, data) => {
    if (data.event === 'checking') {
      progress.style.display = 'block';
      progress.removeAttribute('aria-valuenow');
      progress.setAttribute('aria-valuetext', 'Checking for updates');
      bar.style.width = '35%';
      bar.style.animation = 'forgeUpdateScan 1.3s ease-in-out infinite alternate';
      percent.style.display = 'inline';
      percent.textContent = '…';
    } else if (data.event === 'progress' || data.event === 'downloaded') {
      const n = data.event === 'downloaded' ? 100 : Math.max(0, Math.min(100, Number(data.percent) || 0));
      progress.style.display = 'block';
      bar.style.animation = 'none';
      bar.style.transform = '';
      bar.style.width = n + '%';
      progress.setAttribute('aria-valuenow', String(Math.round(n)));
      progress.removeAttribute('aria-valuetext');
      percent.style.display = 'inline';
      percent.textContent = Math.round(n) + '%';
    } else if (['current', 'available', 'error'].includes(data.event)) reset();
  });
});

/* Load the optional Cyber Arcane visual layer without altering existing UI events. */
window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cyberArcaneTheme')) return;
  const link = document.createElement('link');
  link.id = 'cyberArcaneTheme';
  link.rel = 'stylesheet';
  link.href = './cyber-arcane.css';
  document.head.appendChild(link);
  const orb = document.createElement('div');
  orb.className = 'cyber-arcane-orb';
  orb.setAttribute('aria-hidden', 'true');
  document.body.appendChild(orb);
});

/* Independent updater feedback: make network failures visible next to Check Updates. */
window.addEventListener('DOMContentLoaded', () => {
  const check = document.getElementById('desktopCheckUpdate');
  if (!check) return;
  const feedback = document.createElement('div');
  feedback.id = 'cyberUpdateFeedback';
  feedback.setAttribute('role','status');
  feedback.setAttribute('aria-live','polite');
  feedback.style.cssText = 'margin:8px 0;font-size:12px;color:#f4c7ff;white-space:normal;max-width:480px';
  check.insertAdjacentElement('afterend', feedback);
  ipcRenderer.on('forge:update-status', (_event,data) => {
    if(data.event==='checking') feedback.textContent='Contacting GitHub Releases… (up to 30 seconds)';
    else if(data.event==='current') feedback.textContent='You are using the latest available published version.';
    else if(data.event==='available') feedback.textContent='Update available: v'+data.version;
    else if(data.event==='progress') feedback.textContent='Downloading update: '+Math.round(data.percent||0)+'%';
    else if(data.event==='downloaded') feedback.textContent='Update downloaded. Ready to install.';
    else if(data.event==='error') feedback.textContent='Update check failed: '+(data.message||'Unknown error');
  });
});
