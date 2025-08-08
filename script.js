document.addEventListener('DOMContentLoaded', () => {
  fetch('./data/notebooks.json')
    .then(response => response.json())
    .then(data => exibirNotebooks(data))
    .catch(error => console.error("Erro ao carregar JSON:", error));
});

function exibirNotebooks(notebooks) {
  const container = document.getElementById('notebooks-container');
  notebooks.forEach(nb => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${nb.imagem}" alt="${nb.modelo}">
      <div class="card-content">
        <h2>${nb.modelo}</h2>
        <p>Cpu: ${nb.cpu}</p>
        <p>Ram: ${nb.ram}</p>
        <p>Ssd: ${nb.ssd}</p>
        <p>Tela: ${nb.tela}</p>
        <p>Gpu: ${nb.gpu}</p>
        <p>Os: ${nb.os}</p>
        <p>Uso indicado: ${nb.uso_indicado.map(n => `<li>${n}</li>`).join('')}</p>
      </div>
    `;
    
    document.getElementById('indicado_dropdown').addEventListener('input', (e) => {
    
      //Opcao do usuario  
      let opcao = e.target.value
      //Verifica se o valor selecinado existe na lita 'uso_indicado' do JSON e os exibe, 
      // caso contrário ele os deleta (incompleto.)
          if(nb.uso_indicado.includes(opcao)){
            container.appendChild(card)
            console.log(opcao)
          }else{
            try{
            container.removeChild(card)
              
            }
            catch(erro){
              console.log(`O card ${nb.modelo} já foi removido.`)
            }
          }
        
       })
      
    });
}
