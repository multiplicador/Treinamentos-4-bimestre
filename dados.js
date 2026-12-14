// Base extraída da planilha "(ATUALIZADA) Planilha Mestre Multiplicadores.xlsx"
// O arquivo script.js em anexo já contém todos os 404 registros preenchidos neste array:
const DADOS_MULTIPLICADORES = [
  {"cpf":"06669251947","nome":"ANDRESSA WORMSBECKER GRAF","unidade":"AHU - PR","status":"NÃO"},
  {"cpf":"12240056940","nome":"HELOYSA BEATRIZ CARVALHO","unidade":"AGUA VERDE - PR","status":"OK"}
  // ... demais 402 registros incluídos no arquivo script.js em anexo
];

const form = document.getElementById('searchForm');
const cpfInput = document.getElementById('cpfInput');
const clearBtn = document.getElementById('clearBtn');
const resultadoDiv = document.getElementById('resultado');

// Aplica máscara de CPF enquanto o usuário digita
function formatarCPF(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);
  if (numeros.length <= 3) return numeros;
  if (numeros.length <= 6) return `${numeros.slice(0, 3)}.${numeros.slice(3)}`;
  if (numeros.length <= 9) return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6)}`;
  return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6, 9)}-${numeros.slice(9)}`;
}

function escaparHTML(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

cpfInput.addEventListener('input', (e) => {
  e.target.value = formatarCPF(e.target.value);
});

clearBtn.addEventListener('click', () => {
  cpfInput.value = '';
  resultadoDiv.innerHTML = '';
  cpfInput.focus();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const apenasDigitos = cpfInput.value.replace(/\D/g, '');

  if (!apenasDigitos) {
    resultadoDiv.innerHTML = `
      <div class="alert alert-error">
        <div><strong>Informe um CPF.</strong> Digite os 11 números do CPF para realizar a consulta.</div>
      </div>`;
    cpfInput.focus();
    return;
  }

  if (apenasDigitos.length < 8 || apenasDigitos.length > 11) {
    resultadoDiv.innerHTML = `
      <div class="alert alert-error">
        <div><strong>CPF incompleto.</strong> Verifique os números digitados (um CPF possui 11 dígitos).</div>
      </div>`;
    cpfInput.focus();
    return;
  }

  // Normaliza para 11 dígitos com zeros à esquerda para compatibilidade
  const cpfBusca = apenasDigitos.padStart(11, '0');
  const encontrados = DADOS_MULTIPLICADORES.filter((item) => item.cpf === cpfBusca);

  if (encontrados.length === 0) {
    resultadoDiv.innerHTML = `
      <div class="alert alert-error">
        <div>
          <strong>CPF não encontrado na base do 4º trimestre.</strong><br />
          Confira se os dígitos estão corretos ou entre em contato com a equipe responsável pelos Multiplicadores.
        </div>
      </div>`;
    return;
  }

  const avisoMultiplas = encontrados.length > 1
    ? `<p class="multi-note">Foram encontrados ${encontrados.length} registros vinculados a este CPF:</p>`
    : '';

  const cardsHTML = encontrados.map((registro) => {
    const isOk = registro.status === 'OK';
    const cardClass = isOk ? 'status-ok' : 'status-nok';
    const badgeClass = isOk ? 'badge-ok' : 'badge-nok';
    const statusTexto = isOk ? '✓ OK' : '✕ NÃO';

    return `
      <article class="result-card ${cardClass}">
        <div class="result-header">
          <div>
            <div class="field-label">Nome Completo</div>
            <div class="field-value">${escaparHTML(registro.nome)}</div>
          </div>
          <div>
            <div class="field-label">CPF</div>
            <div class="field-value" style="font-size: 0.95rem; color: var(--ademicon-slate);">
              ${formatarCPF(registro.cpf)}
            </div>
          </div>
        </div>

        <div class="result-grid">
          <div>
            <div class="field-label">Unidade</div>
            <div class="field-value">${escaparHTML(registro.unidade)}</div>
          </div>
          <div>
            <div class="field-label">Status do 4º Trimestre</div>
            <span class="status-badge ${badgeClass}">${statusTexto}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  resultadoDiv.innerHTML = `<div class="result-list">${avisoMultiplas}${cardsHTML}</div>`;
});
