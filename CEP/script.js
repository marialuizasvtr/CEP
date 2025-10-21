document.getElementById('buscar').addEventListener('click', function () {
  const cep = document.getElementById('cep').value.replace(/\D/g, '');

  if (cep.length !== 8) {
    alert('CEP inválido. Digite 8 dígitos.');
    return;
  }

  // Passo 1: tentar buscar no JSON local
  fetch('dados.json')
    .then(response => response.json())
    .then(dadosLocais => {
      if (dadosLocais[cep]) {
        preencherCampos(dadosLocais[cep]);
        console.log('CEP encontrado no banco de dados local.');
      } else {
        // Passo 2: Buscar na API do ViaCEP
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
          .then(response => response.json())
          .then(apiData => {
            if (apiData.erro) {
              alert('CEP não encontrado nem na API.');
              return;
            }
            preencherCampos(apiData);
            console.log('CEP buscado na API ViaCEP.');
          })
          .catch(err => {
            console.error('Erro ao buscar na API:', err);
            alert('Erro ao buscar o CEP na API.');
          });
      }
    })
    .catch(err => {
      console.error('Erro ao carregar dados locais:', err);
      alert('Erro ao acessar o banco de dados local.');
    });
});

function preencherCampos(data) {
  document.getElementById('logradouro').value = data.logradouro || '';
  document.getElementById('bairro').value = data.bairro || '';
  document.getElementById('cidade').value = data.localidade || data.cidade || '';
  document.getElementById('uf').value = data.uf || '';
}
