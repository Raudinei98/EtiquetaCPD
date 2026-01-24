
const filialSelect = document.getElementById('filial');
const equipamentoInput = document.getElementById('equipamento');
const setorInput = document.getElementById('setor');
const dataInput = document.getElementById('data');
const textArea = document.getElementById('txt-free')
const etqenvio = document.getElementById('etq-env')
const etqtext = document.getElementById('etq-txt-free')
const wrapperForm = document.querySelector('.wrapperForm');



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

function toggleForm() {
    if (etqtext.checked) {
        // Texto Livre selecionado
        wrapperForm.querySelector('form:first-child').style.display = 'none'; // oculta inputs
        wrapperForm.querySelector('form:last-child').style.display = 'block';  // mostra textarea
        // Atualiza preview com conteúdo do textarea
        pFilial.textContent = '';
        pSetor.textContent = '';
        pEquipamento.textContent = '';
        pData.textContent = textArea.value || 'Texto Livre';
    } else {
        // Etiqueta de Envio selecionada
        wrapperForm.querySelector('form:first-child').style.display = 'flex'; // mostra inputs
        wrapperForm.querySelector('form:last-child').style.display = 'none';   // oculta textarea
        // Atualiza preview normal
        atualizarPreview();
    }
}

// Quando muda o radio
etqenvio.addEventListener('change', toggleForm);
etqtext.addEventListener('change', toggleForm);

// Atualiza preview enquanto digita no textarea
textArea.addEventListener('input', () => {
    if (etqtext.checked) {
        pFilial.textContent = '';
        pSetor.textContent = '';
        pEquipamento.textContent = '';
        pData.textContent = textArea.value || 'Texto Livre';
    }
});

// Inicializa estado ao carregar a página
window.addEventListener('DOMContentLoaded', toggleForm);




filialSelect.addEventListener('change', atualizarPreview);
equipamentoInput.addEventListener('input', atualizarPreview);
setorInput.addEventListener('input', atualizarPreview);
dataInput.addEventListener('change', atualizarPreview);


setDataAtual();
atualizarPreview();


document.querySelector('button').addEventListener('click', () => {
    window.print();
});
