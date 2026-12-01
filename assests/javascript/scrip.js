function cadastrarPessoa(){
    var dados = {
            'nome' : document.querySelector('#nome').value.trim(),
            'email': document.querySelector('#email').value.trim(),
            'senha' : document.querySelector('#senha').value.trim(),
        };  
    console.log(dados);

    const verif = document.querySelector('#confirm').value;
    const pass = document.querySelector('#senha').value;

    if(pass < 8){
        alert(`Sua senha precisa de no minimo 8`)
    };
    if(verif !== pass){
        alert(`Senha incorreta`);
    }else{
    const dadoSalvo = JSON.parse(localStorage.getItem('Clientes')) || [];
    dadoSalvo.push(dados);
    localStorage.setItem('Clientes',JSON.stringify(dadoSalvo));
    }
};

