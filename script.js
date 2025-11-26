const inputNomeAluno = document.getElementById('nomeAluno');
const inputNotaAluno = document.getElementById('notaAluno');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaAlunos = document.getElementById('listaAlunos');

let alunos = [];

function calcularSituacao(nota) {
    if (nota >= 7) {
        return 'Aprovado';
    } else if (nota >= 4 && nota <= 6.9) {
        return 'Recuperação';
    } else {
        return 'Reprovado';
    }
}

function adicionarAluno() {
    const nomeAluno = inputNomeAluno.value.trim();
    const notaAluno = parseFloat(inputNotaAluno.value);

    if (nomeAluno === '') {
        alert('Por favor, digite o nome do aluno!');
        return;
    }

    if (isNaN(notaAluno) || notaAluno < 0 || notaAluno > 10) {
        alert('Por favor, digite uma nota válida entre 0 e 10!');
        return;
    }

    const situacao = calcularSituacao(notaAluno);

    const aluno = {
        nome: nomeAluno,
        nota: notaAluno,
        situacao: situacao
    };

    alunos.push(aluno);

    atualizarLista();

    inputNomeAluno.value = '';
    inputNotaAluno.value = '';
    inputNomeAluno.focus();
}

function atualizarLista() {
    listaAlunos.innerHTML = '';

    for (let i = 0; i < alunos.length; i++) {
        const aluno = alunos[i];

        const li = document.createElement('li');

        let cor = '';
        if (aluno.situacao === 'Aprovado') {
            cor = 'green';
        } else if (aluno.situacao === 'Recuperação') {
            cor = 'orange';
        } else {
            cor = 'red';
        }

        li.innerHTML = `<strong>${aluno.nome}</strong> - Nota: ${aluno.nota.toFixed(1)} - Situação: <span style="color: ${cor}; font-weight: bold;">${aluno.situacao}</span>`;

        listaAlunos.appendChild(li);
    }
}

btnAdicionar.addEventListener('click', adicionarAluno);

inputNotaAluno.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        adicionarAluno();
    }
});

inputNomeAluno.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        adicionarAluno();
    }
});