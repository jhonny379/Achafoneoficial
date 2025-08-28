document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const phoneInput = document.getElementById('phone-number');
    const searchBtn = document.getElementById('search-btn');
    const newSearchBtn = document.getElementById('new-search-btn');
    const searchContainer = document.querySelector('.search-container');
    const loadingContainer = document.getElementById('loading-container');
    const resultsContainer = document.getElementById('results-container');
    const progressBar = document.getElementById('progress');
    const statusText = document.getElementById('status-text');
    const resultNumber = document.getElementById('result-number');
    const resultState = document.getElementById('result-state');
    const resultCarrier = document.getElementById('result-carrier');
    
    // Máscara para o campo de telefone
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 2) {
                value = `(${value}`;
            } else if (value.length <= 7) {
                value = `(${value.substring(0, 2)}) ${value.substring(2)}`;
            } else if (value.length <= 11) {
                value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7)}`;
            } else {
                value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7, 11)}`;
            }
        }
        e.target.value = value;
    });
    
    // Dados de DDD por estado
    const dddData = {
        '11': { state: 'São Paulo', carrier: 'Vivo', location: 'Praça da Sé, 1 - Centro, São Paulo - SP, 01001-000' },
        '12': { state: 'São Paulo', carrier: 'Claro', location: 'Av. Getúlio Vargas, 123 - Centro, Aparecida - SP, 12570-000' },
        '13': { state: 'São Paulo', carrier: 'Tim', location: 'Av. Ana Costa, 456 - Gonzaga, Santos - SP, 11060-002' },
        '14': { state: 'São Paulo', carrier: 'Oi', location: 'Rua Batista de Carvalho, 789 - Centro, Bauru - SP, 17010-001' },
        '15': { state: 'São Paulo', carrier: 'Vivo', location: 'Av. Afonso Vergueiro, 234 - Centro, Sorocaba - SP, 18035-370' },
        '16': { state: 'São Paulo', carrier: 'Claro', location: 'Rua Álvares Cabral, 567 - Centro, Ribeirão Preto - SP, 14010-080' },
        '17': { state: 'São Paulo', carrier: 'Tim', location: 'Av. Alberto Andaló, 890 - Centro, São José do Rio Preto - SP, 15015-000' },
        '18': { state: 'São Paulo', carrier: 'Oi', location: 'Rua Tenente Nicolau Maffei, 321 - Centro, Presidente Prudente - SP, 19010-010' },
        '19': { state: 'São Paulo', carrier: 'Vivo', location: 'Av. Francisco Glicério, 654 - Centro, Campinas - SP, 13012-000' },
        '21': { state: 'Rio de Janeiro', carrier: 'Claro', location: 'Av. Atlântica, 1702 - Copacabana, Rio de Janeiro - RJ, 22021-001' },
        '22': { state: 'Rio de Janeiro', carrier: 'Tim', location: 'Av. Assunção, 987 - Centro, Cabo Frio - RJ, 28906-200' },
        '24': { state: 'Rio de Janeiro', carrier: 'Oi', location: 'Rua do Imperador, 345 - Centro, Petrópolis - RJ, 25620-000' },
        '27': { state: 'Espírito Santo', carrier: 'Vivo', location: 'Av. Jerônimo Monteiro, 432 - Centro, Vitória - ES, 29010-002' },
        '28': { state: 'Espírito Santo', carrier: 'Claro', location: 'Rua Bernardo Horta, 765 - Guandu, Cachoeiro de Itapemirim - ES, 29300-280' },
        '31': { state: 'Minas Gerais', carrier: 'Tim', location: 'Av. Afonso Pena, 1234 - Centro, Belo Horizonte - MG, 30130-003' },
        '32': { state: 'Minas Gerais', carrier: 'Oi', location: 'Av. Rio Branco, 2345 - Centro, Juiz de Fora - MG, 36016-310' },
        '33': { state: 'Minas Gerais', carrier: 'Vivo', location: 'Rua Israel Pinheiro, 3456 - Centro, Governador Valadares - MG, 35020-220' },
        '34': { state: 'Minas Gerais', carrier: 'Claro', location: 'Av. João Naves de Ávila, 4567 - Santa Mônica, Uberlândia - MG, 38408-100' },
        '35': { state: 'Minas Gerais', carrier: 'Tim', location: 'Rua Assis Figueiredo, 5678 - Centro, Poços de Caldas - MG, 37701-704' },
        '37': { state: 'Minas Gerais', carrier: 'Oi', location: 'Rua Goiás, 6789 - Centro, Divinópolis - MG, 35500-012' },
        '38': { state: 'Minas Gerais', carrier: 'Vivo', location: 'Av. Deputado Esteves Rodrigues, 7890 - Centro, Montes Claros - MG, 39400-215' },
        '41': { state: 'Paraná', carrier: 'Claro', location: 'Rua XV de Novembro, 8901 - Centro, Curitiba - PR, 80020-310' },
        '42': { state: 'Paraná', carrier: 'Tim', location: 'Rua Engenheiro Schamber, 9012 - Centro, Ponta Grossa - PR, 84010-340' },
        '43': { state: 'Paraná', carrier: 'Oi', location: 'Av. Paraná, 1023 - Centro, Londrina - PR, 86010-390' },
        '44': { state: 'Paraná', carrier: 'Vivo', location: 'Av. Brasil, 2134 - Zona 01, Maringá - PR, 87013-000' },
        '45': { state: 'Paraná', carrier: 'Claro', location: 'Av. Jorge Schimmelpfeng, 3245 - Centro, Foz do Iguaçu - PR, 85851-110' },
        '46': { state: 'Paraná', carrier: 'Tim', location: 'Rua Tenente Camargo, 4356 - Centro, Francisco Beltrão - PR, 85601-610' },
        '47': { state: 'Santa Catarina', carrier: 'Oi', location: 'Rua XV de Novembro, 5467 - Centro, Blumenau - SC, 89010-000' },
        '48': { state: 'Santa Catarina', carrier: 'Vivo', location: 'Rua Felipe Schmidt, 6578 - Centro, Florianópolis - SC, 88010-002' },
        '49': { state: 'Santa Catarina', carrier: 'Claro', location: 'Av. Getúlio Vargas, 7689 - Centro, Chapecó - SC, 89801-000' },
        '51': { state: 'Rio Grande do Sul', carrier: 'Tim', location: 'Rua dos Andradas, 8790 - Centro Histórico, Porto Alegre - RS, 90020-004' },
        '53': { state: 'Rio Grande do Sul', carrier: 'Oi', location: 'Rua Quinze de Novembro, 9801 - Centro, Pelotas - RS, 96015-000' },
        '54': { state: 'Rio Grande do Sul', carrier: 'Vivo', location: 'Rua Sinimbu, 1012 - Centro, Caxias do Sul - RS, 95020-001' },
        '55': { state: 'Rio Grande do Sul', carrier: 'Claro', location: 'Av. Rio Branco, 2123 - Centro, Santa Maria - RS, 97010-423' },
        '61': { state: 'Distrito Federal', carrier: 'Tim', location: 'Esplanada dos Ministérios, Bloco T - Zona Cívico-Administrativa, Brasília - DF, 70064-900' },
        '62': { state: 'Goiás', carrier: 'Oi', location: 'Av. Goiás, 3234 - Centro, Goiânia - GO, 74010-010' },
        '63': { state: 'Tocantins', carrier: 'Vivo', location: 'Av. JK, 4345 - Centro, Palmas - TO, 77020-011' },
        '64': { state: 'Goiás', carrier: 'Claro', location: 'Av. Presidente Vargas, 5456 - Jardim Presidente, Rio Verde - GO, 75901-970' },
        '65': { state: 'Mato Grosso', carrier: 'Tim', location: 'Av. Getúlio Vargas, 6567 - Centro Norte, Cuiabá - MT, 78005-370' },
        '66': { state: 'Mato Grosso', carrier: 'Oi', location: 'Av. Marechal Rondon, 7678 - Centro, Rondonópolis - MT, 78700-070' },
        '67': { state: 'Mato Grosso do Sul', carrier: 'Vivo', location: 'Av. Afonso Pena, 8789 - Centro, Campo Grande - MS, 79002-072' },
        '68': { state: 'Acre', carrier: 'Claro', location: 'Av. Brasil, 9890 - Centro, Rio Branco - AC, 69900-078' },
        '69': { state: 'Rondônia', carrier: 'Tim', location: 'Av. Sete de Setembro, 1901 - Centro, Porto Velho - RO, 76801-097' },
        '71': { state: 'Bahia', carrier: 'Oi', location: 'Av. Sete de Setembro, 2012 - Campo Grande, Salvador - BA, 40080-002' },
        '73': { state: 'Bahia', carrier: 'Vivo', location: 'Av. Soares Lopes, 3123 - Centro, Ilhéus - BA, 45652-065' },
        '74': { state: 'Bahia', carrier: 'Claro', location: 'Av. Adolfo Viana, 4234 - Centro, Juazeiro - BA, 48903-490' },
        '75': { state: 'Bahia', carrier: 'Tim', location: 'Rua Conselheiro Franco, 5345 - Centro, Feira de Santana - BA, 44002-128' },
        '77': { state: 'Bahia', carrier: 'Oi', location: 'Av. Brumado, 6456 - Brasil, Vitória da Conquista - BA, 45051-000' },
        '79': { state: 'Sergipe', carrier: 'Vivo', location: 'Rua João Pessoa, 7567 - Centro, Aracaju - SE, 49010-130' },
        '81': { state: 'Pernambuco', carrier: 'Claro', location: 'Av. Conde da Boa Vista, 8678 - Boa Vista, Recife - PE, 50060-004' },
        '82': { state: 'Alagoas', carrier: 'Tim', location: 'Av. Fernandes Lima, 9789 - Farol, Maceió - AL, 57055-000' },
        '83': { state: 'Paraíba', carrier: 'Oi', location: 'Av. Epitácio Pessoa, 1890 - Tambauzinho, João Pessoa - PB, 58039-000' },
        '84': { state: 'Rio Grande do Norte', carrier: 'Vivo', location: 'Av. Salgado Filho, 2901 - Lagoa Nova, Natal - RN, 59075-000' },
        '85': { state: 'Ceará', carrier: 'Claro', location: 'Av. Desembargador Moreira, 3012 - Aldeota, Fortaleza - CE, 60170-002' },
        '86': { state: 'Piauí', carrier: 'Tim', location: 'Av. Frei Serafim, 4123 - Centro, Teresina - PI, 64001-020' },
        '87': { state: 'Pernambuco', carrier: 'Oi', location: 'Av. Cardoso de Sá, 5234 - Centro, Petrolina - PE, 56302-140' },
        '88': { state: 'Ceará', carrier: 'Vivo', location: 'Av. Padre Cícero, 6345 - Centro, Juazeiro do Norte - CE, 63010-020' },
        '89': { state: 'Piauí', carrier: 'Claro', location: 'Rua Monsenhor Hipólito, 7456 - Centro, Picos - PI, 64600-000' },
        '91': { state: 'Pará', carrier: 'Tim', location: 'Av. Presidente Vargas, 8567 - Campina, Belém - PA, 66017-000' },
        '92': { state: 'Amazonas', carrier: 'Oi', location: 'Av. Eduardo Ribeiro, 9678 - Centro, Manaus - AM, 69010-001' },
        '93': { state: 'Pará', carrier: 'Vivo', location: 'Av. Mendonça Furtado, 1789 - Santa Clara, Santarém - PA, 68005-100' },
        '94': { state: 'Pará', carrier: 'Claro', location: 'Folha 32, Quadra 7, Lote 32 - Nova Marabá, Marabá - PA, 68507-670' },
        '95': { state: 'Roraima', carrier: 'Tim', location: 'Av. Sebastião Diniz, 2890 - Centro, Boa Vista - RR, 69301-040' },
        '96': { state: 'Amapá', carrier: 'Oi', location: 'Av. FAB, 3901 - Central, Macapá - AP, 68900-073' },
        '97': { state: 'Amazonas', carrier: 'Vivo', location: 'Estrada do Aeroporto, 4012 - Centro, Tefé - AM, 69550-055' },
        '98': { state: 'Maranhão', carrier: 'Claro', location: 'Av. Jerônimo de Albuquerque, 5123 - Cohafuma, São Luís - MA, 65071-750' },
        '99': { state: 'Maranhão', carrier: 'Tim', location: 'Rua Godofredo Viana, 6234 - Centro, Imperatriz - MA, 65900-100' }
    };
    
    // Função para simular o rastreamento
    function simulateTracking() {
        // Validar o número de telefone
        const phoneNumber = phoneInput.value.replace(/\D/g, '');
        if (phoneNumber.length < 10) {
            alert('Por favor, digite um número de telefone válido com DDD.');
            return;
        }
        
        // Extrair o DDD
        const ddd = phoneNumber.substring(0, 2);
        
        // Verificar se o DDD existe
        if (!dddData[ddd]) {
            alert('DDD não reconhecido. Por favor, verifique o número.');
            return;
        }
        
        // Mostrar a tela de carregamento
        searchContainer.style.display = 'none';
        loadingContainer.style.display = 'flex';
        resultsContainer.style.display = 'none';
        
        // Simular o progresso
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 5;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = `${progress}%`;
            
            // Atualizar o texto de status
            if (progress < 20) {
                statusText.textContent = 'Conectando aos servidores...';
            } else if (progress < 40) {
                statusText.textContent = 'Acessando banco de dados de operadoras...';
            } else if (progress < 60) {
                statusText.textContent = 'Triangulando sinal de torres celulares...';
            } else if (progress < 80) {
                statusText.textContent = 'Verificando registros de atividade...';
            } else if (progress < 95) {
                statusText.textContent = 'Analisando padrões de uso suspeitos...';
            } else {
                statusText.textContent = 'Finalizando rastreamento...';
            }
            
            // Quando o progresso estiver completo
            if (progress === 100) {
                clearInterval(progressInterval);
                
                // Aguardar um pouco antes de mostrar os resultados
                setTimeout(() => {
                    showResults(phoneNumber, ddd);
                }, 1000);
            }
        }, 200);
    }
    
    // Função para mostrar os resultados
    function showResults(phoneNumber, ddd) {
        // Formatar o número para exibição
        const formattedNumber = `(${phoneNumber.substring(0, 2)}) ${phoneNumber.substring(2, 7)}-${phoneNumber.substring(7)}`;
        
        // Preencher os resultados
        resultNumber.textContent = formattedNumber;
        resultState.textContent = dddData[ddd].state;
        resultCarrier.textContent = dddData[ddd].carrier;
        
        // Obter referência ao elemento de localização e definir o conteúdo
        const resultLocation = document.getElementById('result-location');
        if (resultLocation) {
            // Manter o elemento com a classe blurred para que apareça borrado
            // mas atualizar o conteúdo com o endereço parcialmente tarjado
            const address = dddData[ddd].location;
            
            // Dividir o endereço em partes para tarjar seletivamente
            const parts = address.split(',');
            
            // Primeira parte: Rua e número (manter rua, tarjar número)
            let streetPart = parts[0];
            const streetParts = streetPart.split(' ');
            const lastIndex = streetParts.length - 1;
            
            // Tarjar o número da rua (geralmente o último elemento)
            if (streetParts.length > 1 && /\d/.test(streetParts[lastIndex])) {
                streetParts[lastIndex] = '███';
            }
            
            // Reconstruir a parte da rua
            streetPart = streetParts.join(' ');
            
            // Segunda parte: Bairro (tarjar completamente)
            const districtPart = ' ███████';
            
            // Terceira parte: Cidade e estado (manter cidade, tarjar estado)
            let cityPart = parts[2] || '';
            if (cityPart) {
                const cityStateParts = cityPart.trim().split(' - ');
                if (cityStateParts.length > 1) {
                    cityPart = ` ${cityStateParts[0]} - ██`;
                }
            }
            
            // Quarta parte: CEP (tarjar completamente)
            const cepPart = ' ██████-███';
            
            // Reconstruir o endereço com partes tarjadas
            const censoredAddress = `${streetPart},${districtPart},${cityPart},${cepPart}`;
            
            resultLocation.innerHTML = censoredAddress + ' <i class="fas fa-lock"></i>';
        }
        
        // Mostrar a tela de resultados
        loadingContainer.style.display = 'none';
        resultsContainer.style.display = 'block';
    }
    
    // Evento de clique no botão de busca
    searchBtn.addEventListener('click', simulateTracking);
    
    // Evento de tecla Enter no campo de telefone
    phoneInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            simulateTracking();
        }
    });
    
    // Evento de clique no botão de nova busca
    newSearchBtn.addEventListener('click', function() {
        // Limpar o campo de telefone
        phoneInput.value = '';
        
        // Resetar o progresso
        progressBar.style.width = '0%';
        
        // Voltar para a tela de busca
        resultsContainer.style.display = 'none';
        searchContainer.style.display = 'block';
    });
    
    // Adicionar efeito de digitação no campo de telefone
    phoneInput.focus();
});