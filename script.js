
const filialSelect = document.getElementById('filial');
const equipamentoInput = document.getElementById('equipamento');
const setorInput = document.getElementById('setor');
const dataInput = document.getElementById('data');
const textArea = document.getElementById('txt-free')
const etqenvio = document.getElementById('etq-env')
const etqtext = document.getElementById('etq-txt-free')



const pFilial = document.getElementById('p-filial');
const pSetor = document.getElementById('p-setor');
const pEquipamento = document.getElementById('p-equipamento');
const pData = document.getElementById('p-data');


function setDataAtual() {
    const hoje = new Date();
    const yyyy = hoje.getFullYear();
    const mm = String(hoje.getMonth() + 1).padStart(2, '0');
    const dd = String(hoje.getDate()).padStart(2, '0');

    const dataFormatada = `${yyyy}-${mm}-${dd}`;
    dataInput.value = dataFormatada;


    pData.textContent = `${dd}/${mm}/${yyyy}`;
}


function atualizarPreview() {
    pFilial.textContent = filialSelect.options[filialSelect.selectedIndex].text;
    pSetor.textContent = setorInput.value || 'Nome do Setor';
    pEquipamento.textContent = equipamentoInput.value || 'Equipamento';

    if (dataInput.value) {
        const [yyyy, mm, dd] = dataInput.value.split('-');
        pData.textContent = `${dd}/${mm}/${yyyy}`;
    }
}


filialSelect.addEventListener('change', atualizarPreview);
equipamentoInput.addEventListener('input', atualizarPreview);
setorInput.addEventListener('input', atualizarPreview);
dataInput.addEventListener('change', atualizarPreview);


setDataAtual();
atualizarPreview();


document.querySelector('button').addEventListener('click', () => {
    window.print();
});
