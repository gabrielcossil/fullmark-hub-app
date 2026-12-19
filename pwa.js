(() => {
  if (new URLSearchParams(location.search).get('demoTools') === '1') {
    document.body.classList.add('demo-tools');
  }

  const addLink = (rel, href) => {
    const link = document.createElement('link');
    link.rel = rel;
    link.href = href;
    document.head.append(link);
  };

  addLink('manifest', './manifest.webmanifest');
  addLink('apple-touch-icon', './icons/icon-192.png');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = './pwa.css';
  document.head.append(stylesheet);

  const card = document.createElement('aside');
  card.className = 'pwa-card';
  card.setAttribute('aria-label', 'Instalação e armazenamento local');
  card.innerHTML = `
    <div class="pwa-top">
      <div class="pwa-status">
        <span class="pwa-dot" aria-hidden="true"></span>
        <span id="pwa-status-text" role="status" aria-live="polite">Demonstração local · dados neste aparelho</span>
      </div>
      <button class="pwa-toggle" id="pwa-toggle" type="button" aria-expanded="true">Opções</button>
    </div>
    <div class="pwa-content">
      <div class="pwa-actions">
        <button class="pwa-install" id="pwa-install" type="button">Como instalar</button>
        <button class="pwa-export" id="pwa-export" type="button">Exportar backup</button>
        <button class="pwa-import" id="pwa-import" type="button">Importar backup</button>
        <button class="pwa-clear" id="pwa-clear" type="button">Apagar dados</button>
        <input id="pwa-import-file" type="file" accept=".json,application/json" hidden>
      </div>
      <p class="pwa-warning">O backup inclui dados pessoais e anexos. Guarde o arquivo em local seguro.</p>
      <details class="pwa-details">
        <summary>Sobre esta versão</summary>
        <p>Esta demonstração salva seu progresso e anexos somente neste navegador. Não há conta real, sincronização ou envio para a equipe. O Mark e as respostas de IA são simulações locais; não usam um modelo online. Após abrir uma vez com internet local, o app pode ser usado offline.</p>
      </details>
    </div>
  `;
  document.body.append(card);

  const statusText = card.querySelector('#pwa-status-text');
  const installButton = card.querySelector('#pwa-install');
  const toggleButton = card.querySelector('#pwa-toggle');
  const importFile = card.querySelector('#pwa-import-file');
  const mobile = window.matchMedia('(max-width: 600px)').matches;
  card.classList.toggle('is-collapsed', mobile);
  toggleButton.setAttribute('aria-expanded', String(!mobile));
  toggleButton.textContent = mobile ? 'Opções' : 'Recolher';
  let installPrompt = null;
  let offlineReady = false;

  function updateStatus() {
    if (!navigator.onLine) {
      statusText.textContent = offlineReady
        ? 'Offline · app e documentos disponíveis neste aparelho'
        : 'Offline · abra o app online uma vez para preparar o uso offline';
      card.classList.toggle('is-offline', offlineReady);
      return;
    }
    statusText.textContent = offlineReady
      ? 'App pronto para uso offline · dados neste aparelho'
      : 'Demonstração local · dados neste aparelho';
    card.classList.toggle('is-offline', false);
  }

  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  window.addEventListener('fullmark:storage-error', event => {
    console.error('O armazenamento local do Fullmark Hub não está disponível.', event.detail);
    statusText.textContent = 'Erro ao salvar dados · verifique o espaço do navegador';
    card.classList.add('has-error');
  });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    installButton.textContent = 'Instalar aplicativo';
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installButton.textContent = 'Aplicativo instalado';
    installButton.disabled = true;
  });

  toggleButton.addEventListener('click', () => {
    const expanded = card.classList.toggle('is-collapsed') === false;
    toggleButton.setAttribute('aria-expanded', String(expanded));
    toggleButton.textContent = expanded ? 'Recolher' : 'Opções';
  });

  installButton.addEventListener('click', async () => {
    if (!installPrompt) {
      window.alert('No Chrome ou Edge, use o ícone de instalação na barra de endereço ou o menu “Instalar Fullmark Hub”. No Safari do Mac, escolha Arquivo > Adicionar ao Dock.');
      return;
    }
    installButton.disabled = true;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'dismissed') installButton.textContent = 'Instalação não concluída';
    installPrompt = null;
    installButton.disabled = false;
  });

  card.querySelector('#pwa-export').addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      if (typeof window.fullmarkExportData !== 'function') throw new Error('A função de backup não foi carregada.');
      await window.fullmarkExportData();
    } catch (error) {
      console.error('Não foi possível exportar o backup local.', error);
      window.alert(error.message || 'Não foi possível exportar o backup.');
    } finally {
      button.disabled = false;
    }
  });

  card.querySelector('#pwa-import').addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', async () => {
    const file = importFile.files?.[0];
    if (!file) return;
    if (!window.confirm('Importar este backup substituirá os dados e anexos atuais deste navegador. Deseja continuar?')) {
      importFile.value = '';
      return;
    }
    try {
      if (typeof window.fullmarkImportData !== 'function') throw new Error('A função de restauração não foi carregada.');
      await window.fullmarkImportData(file);
    } catch (error) {
      console.error('Não foi possível importar o backup local.', error);
      window.alert(error.message || 'Não foi possível importar o backup.');
      importFile.value = '';
    }
  });

  card.querySelector('#pwa-clear').addEventListener('click', async () => {
    if (!window.confirm('Apagar o progresso e todos os anexos salvos neste navegador? Esta ação não pode ser desfeita.')) return;
    try {
      if (typeof window.fullmarkClearLocalData !== 'function') {
        throw new Error('A função de limpeza não foi carregada.');
      }
      await window.fullmarkClearLocalData();
    } catch (error) {
      console.error('Não foi possível apagar os dados locais.', error);
      window.alert('Não foi possível apagar os dados locais. Feche outras janelas do Fullmark Hub e tente novamente.');
    }
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        offlineReady = true;
        updateStatus();
      })
      .catch(error => {
        console.error('Falha ao preparar o modo offline do Fullmark Hub.', error);
        statusText.textContent = 'Não foi possível preparar o modo offline';
        card.classList.add('has-error');
      });
  } else {
    statusText.textContent = 'Abra pelo iniciador para instalar e ativar o modo offline';
  }

  updateStatus();
})();
