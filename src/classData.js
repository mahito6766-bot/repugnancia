export const CLASS_DATA = {
  "Inventor": {
    "passiveSlots": 2,
    "activeSlots": 3,
    "abilities": [
      {
        "name": "Ego",
        "type": "ativa",
        "description": "Sempre que realizar um teste de perícia, você pode gastar 2 PE para adicionar seu valor de Inteligência ao resultado do teste. Esta habilidade não pode ser utilizada em testes de ataque."
      },
      {
        "name": "Inventário Expandido",
        "type": "passiva",
        "description": "Seu limite de inventário aumenta em uma quantidade igual ao seu valor de Inteligência."
      },
      {
        "name": "Estoque de Peças",
        "type": "passiva",
        "description": "Você pode armazenar peças, latarias e componentes mecânicos separadamente do inventário comum. Sua capacidade de armazenamento é igual ao seu valor de Inteligência. Uma vez por rodada, você pode gastar 1 PE para utilizar um desses componentes como uma ação livre."
      },
      {
        "name": "Especialista em Fabricação",
        "type": "passiva",
        "description": "passa a poder fabricar itens superiores com uma melhoria pagando metade do preço ao fabricar"
      },
      {
        "name": "Combatente Mecânico",
        "type": "passiva",
        "description": "Pré-requisitos: Treinado em Luta e Fortitude.\nrecebe proficiência com armas táticas corpo a corpo. Quando empunha uma arma corpo a corpo, pode utilizar Inteligência no lugar de Força nos testes de ataque e nas rolagens de dano."
      },
      {
        "name": "Blindagem Especializada",
        "type": "passiva",
        "description": "Você recebe proficiência com armaduras medias e escudos medios. Quando estiver utilizando uma armadura, pode usar Inteligência no lugar de Destreza para calcular sua Defesa."
      },
      {
        "name": "Alquimia Medicinal",
        "type": "passiva",
        "description": "Quando utilizar um item alquímico que restaure pontos de vida, você pode gastar uma quantidade de PM à sua escolha, limitada pelo seu valor de Inteligência. Para cada PM gasto, o item recupera um dado adicional de cura do mesmo tipo utilizado originalmente."
      },
      {
        "name": "Arremesso Alquímico",
        "type": "passiva",
        "description": "Você pode arremessar itens alquímicos e poções em alcance médio. Além disso, pode utilizar Inteligência no lugar de Destreza para calcular a DT dos testes de resistência provocados por esses itens."
      },
      {
        "name": "Engenharia Aprimorada",
        "type": "passiva",
        "description": "Quando utilizar um item ou uma engenhoca fabricada por você, pode gastar 1 PM para aumentar em +2 a DT para resistir aos efeitos desse equipamento."
      },
      {
        "name": "Especialização Técnica",
        "type": "passiva",
        "description": "Escolha uma quantidade de perícias treinadas igual ao seu valor de Inteligência. Ao realizar testes com essas perícias, você pode gastar 2 PE para receber um bônus de +10 no resultado. Essa habilidade não pode ser utilizada em testes de ataque. Bônus temporários não aumentam a quantidade de perícias escolhidas."
      },
      {
        "name": "Fabricação de Engenhocas",
        "type": "ativa",
        "description": "Custo:3 PE\nVocê consegue construir dispositivos mecânicos improvisados utilizando peças e materiais disponíveis. Execução: 1 rodada. Você pode fabricar uma das seguintes engenhocas, escolhendo uma melhoria para ela. É necessário possuir pelo menos 12 sucatas em metais e materiais para utilizar esta habilidade. Opções de fabricação: \nTorreta \nHP: 6\nDefesa: 5\nDano: 2d8\nAlcance: 9 metros\nA torreta é um dispositivo fixo de disparo automático, utilizado para atacar inimigos dentro de seu alcance. (age depois do inventor) \n Robô auxiliar \nHP: 10\nDefesa: 12\nDano: 2d4\nAlcance: 2 metros\niventario:4\nUm pequeno robô capaz de acompanhar o Inventor e auxiliar em combates. (age antes do inventor) \nArmadilha mecânica \nDano: 5d4\nOcultação: teste de Furtividade.\nDesarme: Crime DT 15.\nUma armadilha que pode ser posicionada e escondida. Quando acionada, causa 5d4 de dano à criatura que a ativou. Caso seja descoberta, pode ser desarmada com um teste de Crime DT 15."
      },
      {
        "name": "Reparo de Emergência",
        "type": "ativa",
        "description": "Custo:2 PE\nVocê consegue consertar equipamentos danificados utilizando ferramentas e conhecimentos mecânicos. Execução: Ação padrão. Ao utilizar esta habilidade em um item quebrado, você restaura metade de seus pontos de vida máximos, recuperando sua funcionalidade caso alcance os pontos necessários para isso."
      },
      {
        "name": "Sobrecarga",
        "type": "ativa",
        "description": "Custo:3 PE \nVocê força o funcionamento de uma máquina, engenhoca ou equipamento tecnológico além de seus limites normais fazendo equipamentos que não tem energia suficiente funcionar mesmo assim(não funciona se estiver totalmente sem carga)\nExecução: Ação padrão. \nDurante 2 rodadas\no equipamento recebe: \n+5 no dano causado.\n+2 na Defesa.\nAo terminar a sobrecarga o equipamento quebra"
      },
      {
        "name": "Núcleo Reforçado",
        "type": "ativa",
        "description": "Custo:2 PE \nExecução: Ação padrão. \nVocê reforça temporariamente a estrutura interna de uma engenhoca ou robô, aumentando sua resistência mecânica. \nO equipamento escolhido recebe: \n+10 HP temporários.\n+2 na Defesa.\nOs benefícios permanecem até o fim da cena."
      },
      {
        "name": "Modificações Corporais",
        "type": "passiva",
        "description": "Você possui conhecimento suficiente para criar equipamentos mecânicos que podem ser acoplados diretamente ao corpo. Esses equipamentos pertencem à categoria Robótica Corporal e podem substituir partes do corpo ou ser instalados em membros que já sejam robotizados claro pagando metade de seu custo  e tendo os itens necessário para sua fabricação (apenas implantes básicos).\n\nPara instalar ou substituir um equipamento corporal, é necessário realizar a modificação mecânica.\nUm equipamento acoplado ocupa o espaço do membro ou compartimento correspondente.\nPara ativar um equipamento acoplado, é necessário utilizar uma ação padrão, amenos quando outra habilidade permitir o contrário.\nVocê pode fabricar diferentes equipamentos corporais, desde que possua os materiais necessários"
      },
      {
        "name": "Sincronização Mecânica",
        "type": "passiva",
        "description": "Quando ativa uma engenhoca acoplada à sua armadura, você recebe um bônus no teste de ativação igual à quantidade de melhorias presentes na armadura."
      },
      {
        "name": "Ativação Instantânea",
        "type": "ativa",
        "description": "Custo:4 PM \nExecução: Ação livre. \nVocê consegue ativar um implante acoplado à sua seu corpo sem precisar realizar os movimentos ou ação padrão necessários para sua ativação convencional. Você deve gastar 4 PM para ativar um implante acoplado, ignorando o custo de ação padrão da ativação. "
      }
    ]
  },
  "Berserker": {
    "passiveSlots": 4,
    "activeSlots": 1,
    "abilities": [
      {
        "name": "Destruidor",
        "type": "passiva",
        "description": "Quando causar dano com uma arma corpo a corpo de duas mãos, você pode rolar novamente qualquer resultado 1 ou 2 nas rolagens de dano da arma.(uma vez por ataque)\nPré-requisito: Força 3."
      },
      {
        "name": "Espírito Inquebrável",
        "type": "passiva",
        "description": "Enquanto estiver em Fúria, você não fica inconsciente ao chegar a 0 HP ou menos.\nEntretanto, ainda morre caso seus pontos de vida cheguem a um valor negativo igual à metade de seu HP máximo.\nPré-requisito: Alma de Bronze."
      },
      {
        "name": "Esquiva Sobrenatural",
        "type": "passiva",
        "description": "Seus instintos são extremamente apurados, permitindo que você reaja aos perigos antes mesmo de percebê-los conscientemente.\nVocê nunca fica surpreendido ou desprevenido."
      },
      {
        "name": "Alma de Bronze",
        "type": "passiva",
        "description": "Quando entra em Fúria, você recebe pontos de vida temporários iguais à soma de sua Constituição e Força."
      },
      {
        "name": "Ataque Descuidado",
        "type": "ativa",
        "description": "Ao realizar um ataque, você pode escolher atacar de maneira descuidada, abandonando sua defesa para aumentar sua agressividade.\nAo utilizar esta habilidade:\n- Você recebe +1 dado em seus testes de ataque.\nSeus oponentes recebem +1 dado nos testes de ataque contra você.\nOs efeitos permanecem até o início do seu próximo turno."
      },
      {
        "name": "Ódio Selvagem",
        "type": "ativa",
        "description": "Custo: 2 PM\nVocê libera um ódio selvagem, intensificando sua agressividade e sua vontade de destruir seus inimigos.\nEnquanto o efeito estiver ativo:\n- Recebe +2 nos testes de ataque.\nRecebe +2 nas rolagens de dano corpo a corpo.\nEntretanto, não pode realizar ações que exijam calma ou concentração, como utilizar Furtividade ou lançar magias."
      },
      {
        "name": "Golpe Poderoso",
        "type": "ativa",
        "description": "Custo: 1 PM\nAo acertar um ataque corpo a corpo ou com uma arma de arremesso, você pode gastar 1 PM para aumentar a força do golpe.\nO ataque causa um dado adicional de dano do mesmo tipo da arma utilizada.\nExemplos +1d6 de dano.\nMachado de guerra: +1d12 de dano."
      },
      {
        "name": "Brado Assustador",
        "type": "ativa",
        "description": "Custo: 1 PM\nExecução: Ação de movimento.\nVocê solta um grito feroz capaz de intimidar todos os inimigos próximos.\nTodos os inimigos em alcance curto ficam vulneráveis até o fim da cena.\nPré-requisito: Treinado em Intimidação."
      },
      {
        "name": "Sede Sanguinária",
        "type": "passiva",
        "description": "Enquanto está em fúria, quando faz um acerto crítico ou reduz um inimigo a 0 PV ou menos, você recupera 10 PV e 1 Furia."
      },
      {
        "name": "adrenalina",
        "type": "ativa",
        "description": "Custo:2 PM\npode gastar 2 PM para ganhar uma ação padrão extra "
      }
    ]
  },
  "Ladino": {
    "passiveSlots": 3,
    "activeSlots": 2,
    "abilities": [
      {
        "name": "Ataque Rápido",
        "type": "passiva",
        "description": "Quando utiliza armas de disparo ou armas que permitem utilizar Agilidade nos ataques, você recebe +1 dado de dano nos ataques realizados com elas."
      },
      {
        "name": "Mãos Leves",
        "type": "passiva",
        "description": "Enquanto estiver escondido, você pode roubar objetos pequenos sem precisar realizar testes de Crime, desde que o objeto possua peso igual ou inferior a 1.\nPara objetos com peso superior a 1, é necessário realizar um teste de Crime para conseguir roubá-los sem ser percebido."
      },
      {
        "name": "Especialista em Armadilhas",
        "type": "passiva",
        "description": "Você recebe +5 em testes de Investigação para encontrar armadilhas e em testes de resistência contra armadilhas.\nAlém disso, pode desabilitar mecanismos utilizando uma ação padrão, em vez de precisar gastar 1d4 rodadas."
      },
      {
        "name": "Camuflagem Sombria",
        "type": "passiva",
        "description": "Quando estiver escondido em locais escuros, sombreados ou com pouca iluminação, você recebe +5 em testes de Furtividade."
      },
      {
        "name": "Mente Criminosa",
        "type": "passiva",
        "description": "Você soma seu valor de Inteligência aos testes de Crime e Furtividade.\nPré-requisito: Inteligência 1."
      },
      {
        "name": "Gatuno",
        "type": "passiva",
        "description": "Você recebe +2 em testes de Atletismo.\nQuando escala superfícies, não fica desprevenido e pode avançar seu deslocamento normal, em vez de apenas metade dele."
      },
      {
        "name": "Escapista",
        "type": "passiva",
        "description": "Você recebe +5 em testes de Acrobacia para escapar de agarrões, passar por espaços apertados e atravessar pessoas ou obstáculos."
      },
      {
        "name": "Veneno Persistente",
        "type": "passiva",
        "description": "Quando aplica uma dose de veneno em uma arma, o efeito permanece durante três ataques, em vez de apenas um."
      },
      {
        "name": "Movimento Ágil",
        "type": "ativa",
        "description": "Você utiliza sua agilidade para executar movimentos rápidos durante o combate.\nAo ativar esta habilidade, recebe uma ação bônus que permite realizar uma das seguintes ações sem gastar sua ação de movimento:\nCorrer.\nEsconder-se.\nSacar um equipamento ou arma."
      },
      {
        "name": "Mira Precisa",
        "type": "ativa",
        "description": "Você se concentra em um alvo, analisando sua posição e seus movimentos.\nRecebe vantagem no próximo ataque realizado durante o turno atual.\nEntretanto, seu deslocamento é reduzido a 0 até o fim do turno."
      },
      {
        "name": "Esquiva Instintiva",
        "type": "ativa",
        "description": "1 vez por dia\nQuando sofrer um ataque, você pode utilizar seus reflexos para tentar desviar completamente do golpe.\nSe não conseguir evitar o ataque, recebe apenas metade do dano original."
      },
      {
        "name": "Emboscar",
        "type": "ativa",
        "description": "Custo:2 PE\nNa primeira rodada de cada combate, você pode gastar 2 PE para executar uma ação padrão adicional durante seu turno.\nPré-requisito: 3 em agilidade"
      },
      {
        "name": "Contatos no Submundo",
        "type": "ativa",
        "description": "Custo: 2 PM\nExecução: Ação livre.\nAo chegar a uma comunidade equivalente a uma vila ou maior, você pode utilizar seus contatos criminosos para conseguir informações e mercadorias.\nRealize um teste de Carisma DT 10. Caso tenha sucesso, enquanto permanecer naquela comunidade, recebe os seguintes benefícios:\n-  +5 em testes de Investigação para interrogar pessoas.\nPode comprar itens mundanos, poções e pergaminhos com 20% de desconto.\nPode conseguir acesso a itens e serviços proibidos, como armas de pólvora e venenos, conforme a disponibilidade definida pelo mestre.\nO desconto não é cumulativo com Barganha ou outros descontos."
      },
      {
        "name": "Roubo de Mana",
        "type": "ativa",
        "description": "Quando causar dano com um ataque furtivo, você pode absorver parte da energia da criatura atingida.\nPara cada 1d6 de dano causado pelo ataque furtivo:\n-  Você recupera 1 PM temporário.\n  A criatura perde 1 ponto de mana, caso possua.\nEsta habilidade só pode ser utilizada uma vez por cena contra a mesma criatura.\nPré-requisito: Agilidade 3."
      },
      {
        "name": "Fuga Formidável",
        "type": "ativa",
        "description": "Custo: 1 PM\nVocê analisa rapidamente o ambiente, identificando rotas de fuga, passagens e possíveis obstáculos.\nExecução: Ação completa.\nAté o fim da cena, recebe:\n-  +3 metros de deslocamento.\n +5 em testes de Acrobacia.\n +5 em testes de Atletismo.\n Ignora penalidades de deslocamento causadas por terrenos difíceis.\nVocê perde esses benefícios caso realize uma ação que não esteja diretamente relacionada à fuga.\nPode atacar inimigos apenas quando estiverem bloqueando seu caminho ou impedindo sua fuga. Também pode ajudar aliados, desde que eles estejam tentando escapar.\nPré-requisito: Inteligência 1."
      }
    ]
  },
  "Mago": {
    "passiveSlots": 2,
    "activeSlots": 1,
    "abilities": [
      {
        "name": "Poder Mágico",
        "type": "passiva",
        "description": "Você recebe +1 PM máximo para cada 2 magias que aprender permanentemente."
      },
      {
        "name": "Resistência Arcana",
        "type": "passiva",
        "description": "Seu conhecimento sobre as artes mágicas permite resistir melhor a efeitos sobrenaturais. Você recebe vantagem em testes de resistência contra magias e resistência 10 contra danos causados por elas."
      },
      {
        "name": "Ressonância Arcana",
        "type": "passiva",
        "description": "Quando uma magia for anulada a até 9 metros de você, pode absorver parte da energia dissipada e recuperar 1 PM. Esse efeito pode ser ativado apenas uma vez por rodada."
      },
      {
        "name": "Magia Restauradora",
        "type": "ativa",
        "description": "Custo: 1 ação de movimento adicional.\nQuando conjurar uma magia de cura, você pode gastar uma ação de movimento adicional para aumentar a quantidade de cura em +1 dado."
      },
      {
        "name": "Reflexão Arcana",
        "type": "ativa",
        "description": "Custo: o dobro dos PM utilizados pela magia adversária.\nQuando uma magia for lançada contra você, pode tentar refletir sua energia contra o próprio conjurador. Para isso, realize um teste de Misticismo contra o teste do oponente. Caso vença, a magia é refletida contra quem a lançou."
      },
      {
        "name": "Barreira Protetora",
        "type": "ativa",
        "description": "Custo: 3 PM.\nQuando um oponente lançar uma magia contra você, pode criar uma barreira arcana como reação, antes de receber o ataque. A barreira anula o dano causado pela magia."
      },
      {
        "name": "Choque de Magias",
        "type": "ativa",
        "description": "Custo: custo em PM da magia conjurada.\nQuando um oponente lançar uma magia contra você, pode conjurar uma magia de ataque para fazê-la colidir com a magia adversária.\n  Se sua magia possuir dano igual ou superior ao da magia adversária, ambas são anuladas.\n  Se a magia adversária possuir uma diferença superior a 10 pontos de dano, sua magia é anulada e você recebe o efeito completo da magia inimiga."
      },
      {
        "name": "Combinação Elemental",
        "type": "ativa",
        "description": "Custo: 2 PM adicionais.\nAo conjurar duas magias de elementos diferentes em sequência, você pode combinar suas energias em uma única manifestação mágica, unindo os efeitos das duas magias. Por exemplo, combinar fogo e vento pode criar uma explosão expansiva de chamas."
      },
      {
        "name": "Esforço Extra",
        "type": "ativa",
        "description": "Custo: 4 PE.\nVocê força seus limites para manipular a magia com maior velocidade, recebendo uma ação padrão adicional durante seu turno."
      },
      {
        "name": "Último Recurso",
        "type": "ativa",
        "description": "Custo: 3 PV por PM necessário.\nQuando seus PM chegarem a zero, você pode sacrificar sua própria vitalidade para continuar conjurando magias. Cada PM necessário para conjurar uma magia custa 3 PV. Você não pode utilizar essa habilidade caso o custo leve seus PV a zero ou menos. "
      }
    ]
  },
  "Aventureiro": {
    "passiveSlots": 4,
    "activeSlots": 2,
    "abilities": [
      {
        "name": "Resistência Adaptativa",
        "type": "passiva",
        "description": "Seu organismo desenvolveu uma resistência incomum às condições climáticas extremas. Você recebe resistência 5 contra frio e calor ambientais. Além disso, reduz pela metade as penalidades provocadas por temperaturas ."
      },
      {
        "name": "Especialista em Descanso",
        "type": "passiva",
        "description": "Você sabe preparar locais adequados para recuperar suas energias. Sempre que organizar um acampamento, pode aumentar em +1 o nível de qualidade do descanso realizado por você e seus aliados."
      },
      {
        "name": "Corpo Econômico",
        "type": "passiva",
        "description": "Seu organismo aprendeu a aproveitar cada reserva de energia. Durante um período de descanso, você consome uma unidade a menos de comida ou água, à sua escolha. Essa redução não pode diminuir o consumo abaixo de zero."
      },
      {
        "name": "Estômago de Ferro",
        "type": "passiva",
        "description": "Você está acostumado a consumir alimentos de qualidade duvidosa. Recebe vantagem em testes contra doenças, intoxicações e contaminações alimentares. Além disso, pode consumir alimentos estragados sem sofrer seus efeitos negativos comuns, mas continua vulnerável a venenos e substâncias tóxicas."
      },
      {
        "name": "Instinto de Exploração",
        "type": "passiva",
        "description": "Você possui facilidade para encontrar recursos em ambientes hostis. Recebe +5 em testes de Sobrevivência para localizar água, alimentos, materiais naturais e abrigos. Também consegue identificar sinais recentes da passagem de pessoas e criaturas."
      },
      {
        "name": "Mochila Organizada",
        "type": "passiva",
        "description": "Você sabe distribuir o peso de seus equipamentos para aproveitar melhor cada espaço disponível. Seu limite de inventário aumenta em uma quantidade igual a 2 + seu Vigor."
      },
      {
        "name": "Recuperação Natural",
        "type": "passiva",
        "description": "Seu organismo consegue aproveitar melhor os períodos de descanso. Sempre que realizar um descanso curto ou longo, recupera +1dado6 adicional de PV e o restante se recuperar a vida total se torna vida temporária ate o final do dia."
      },
      {
        "name": "Caçador Experiente",
        "type": "passiva",
        "description": "Você aprendeu a identificar os pontos vulneráveis de suas presas. Ao observar uma criatura durante uma rodada, pode identificar uma fraqueza física ou comportamental dela. Quando atacar uma criatura cuja fraqueza tenha identificado, recebe +2 no dano."
      },
      {
        "name": "Combate Improvisado",
        "type": "passiva",
        "description": "Você sabe transformar praticamente qualquer objeto em uma arma. Não sofre penalidades ao utilizar ferramentas, pedaços de madeira, pedras, utensílios ou outros objetos improvisados como armas. Além disso, recebe +10 no dano com armas improvisadas."
      },
      {
        "name": "Reflexos de Caçador",
        "type": "passiva",
        "description": "Você recebe +4 em testes de Agilidade contra ataques surpresa, armadilhas e perigos ambientais."
      },
      {
        "name": "Movimentação de Combate",
        "type": "passiva",
        "description": "Você sabe se movimentar em terrenos difíceis sem desperdiçar energia. Terrenos naturais como neve, areia, lama, pedras e vegetação densa não reduzem seu deslocamento. Além disso, levantar-se após ficar caído não consome sua ação de movimento."
      },
      {
        "name": "Sono Leve",
        "type": "passiva",
        "description": "Mesmo durante o descanso, você permanece atento aos perigos próximos. Recebe vantagem em testes de Percepção para perceber ameaças enquanto dorme e não pode ser surpreendido enquanto estiver descansando em um local onde tenha preparado um abrigo."
      },
      {
        "name": "Instinto de Preservação",
        "type": "passiva",
        "description": "Seu instinto de sobrevivência permite continuar lutando mesmo diante de ferimentos graves. Uma vez por combate, quando sofrer um ataque que reduziria seus PV a zero ou menos, permanece com 1 PV. Essa habilidade só pode ser utilizada novamente após 2 dias.\n"
      },
      {
        "name": "Controle de Temperatura",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução: 5 turnos.\nVocê utiliza materiais disponíveis, técnicas de sobrevivência e improvisações para alterar a temperatura de um ambiente fechado, como uma sala, barraca ou abrigo.\nEscolha aumentar ou diminuir a temperatura em até 2 níveis. O efeito permanece enquanto o ambiente estiver protegido e os materiais utilizados continuarem funcionando."
      },
      {
        "name": "Regulação Térmica",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação padrão.\nVocê utiliza técnicas corporais e materiais disponíveis para regular sua temperatura. Pode aumentar ou diminuir sua temperatura corporal em um nível, reduzindo os efeitos negativos de frio ou calor extremos.\nO efeito dura um period."
      },
      {
        "name": "Acampamento Preparado",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução:1 cena\nVocê prepara cuidadosamente um local para descanso, utilizando materiais encontrados pelo caminho.\nO próximo descanso realizado nesse local recebe +1 nível de qualidade. Além disso, os participantes recebem +2 em testes para perceber ameaças enquanto descansam."
      },
      {
        "name": "Purificação de Emergência",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: 1 cena\nVocê improvisa um método de purificação utilizando materiais disponíveis. Pode tratar até 3 unidades de água contaminada, tornando-as próprias para consumo, desde que não estejam contaminadas por substâncias sobrenaturais ou extremamente perigosas."
      },
      {
        "name": "Racionamento Extremo",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação completa.\nVocê organiza os recursos alimentares e hídricos do grupo, aproveitando cada porção disponível.\nDurante o próximo descanso, cada unidade de comida ou água pode alimentar ou hidratar uma pessoa adicional, sem reduzir os benefícios recebidos. Afeta até 4 pessoas."
      },
      {
        "name": "Marcha Forçada",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução: Ação livre.\nVocê força seu corpo a continuar avançando mesmo quando suas forças estão acabando. Durante 3 rodadas, recebe +3 metros de deslocamento e vantagem em testes de Atletismo.\nQuando o efeito termina, recebe 1 nível de exaustão."
      },
      {
        "name": "Golpe Oportunista",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Reação.\nQuando um inimigo errar um ataque corpo a corpo contra você, pode aproveitar sua abertura para realizar imediatamente um ataque corpo a corpo contra ele.\n"
      },
      {
        "name": "Ataque nas Articulações",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação padrão.\nVocê realiza um ataque direcionado às articulações ou aos membros de um inimigo. Se acertar, causa o dano normal da arma e o alvo deve realizar um teste de resistência.\nCaso falhe, escolha um efeito:\n-  Braços: recebe -2 nos testes de ataque.\n Pernas: tem seu deslocamento reduzido pela metade.\n Cabeça: recebe -2 em testes de Percepção.\nOs efeitos duram até o final do próximo turno do alvo."
      },
      {
        "name": "Investida Selvagem",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação completa.\nVocê avança até seu deslocamento em direção a um inimigo e realiza um ataque corpo a corpo com força total. Se acertar, causa +2 dados de dano da arma utilizada.\nEntretanto, até o início do seu próximo turno, recebe -2 em Defesa."
      },
      {
        "name": "Armadilha de Combate",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação completa.\nVocê utiliza os materiais disponíveis no ambiente para preparar uma armadilha simples em um espaço adjacente.\nA primeira criatura que entrar no espaço deve realizar um teste de resistência. Caso falhe, sofre 3d6 de dano e fica caída. A armadilha pode ser descoberta através de um teste de Investigação."
      },
      {
        "name": "Fuga",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Reação.\nQuando for atingido por um ataque, você pode recuar imediatamente até 3 metros, reduzindo o dano recebido em 1d10 + Agilidade. Não pode utilizar essa habilidade se estiver agarrado, imobilizado ou encurralado."
      },
      {
        "name": "Adrenalina de Emergência",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução: Ação livre.\nVocê força seu organismo a ultrapassar seus limites físicos. Durante 2 rodadas, recebe +4 em testes de ataque, +2 metros de deslocamento e +4 em testes de Atletismo.\nQuando o efeito termina, perde sua próxima ação de movimento devido ao desgaste físico e 1 de sede."
      },
      {
        "name": "Preparação de Campo",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução: ação completa\nVocê prepara uma área para favorecer seu grupo durante um confronto(raio de 6 metros). Escolha um benefício:\n-  Defensivo: todos os aliados recebem +4 em Defesa enquanto permanecerem na área.\n Ofensivo: todos os aliados recebem +2 no primeiro ataque realizado e +1 dado de acerto\n Camuflagem: todos recebem +5 em Furtividade.\nO benefício dura até o grupo abandonar a área ou até o combate terminar."
      },
      {
        "name": "Queimar Reservas",
        "type": "ativa",
        "description": "Custo: 5 PE.\nExecução: Ação livre.\nVocê utiliza suas últimas reservas físicas para continuar lutando. Durante 2 rodadas, recebe +2 em Força, +2 em Vigor e +2 dados com armas de ataques corpo a corpo.\nQuando o efeito termina, perde 1d6 PV e 2 de fome e 3 de sede\n"
      }
    ]
  },
  "Bucaneiro": {
    "passiveSlots": 3,
    "activeSlots": 1,
    "abilities": [
      {
        "name": "Insolência",
        "type": "passiva",
        "description": "Você soma seu Carisma na Defesa, limitado pela sua Agilidade. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou com status negativos."
      },
      {
        "name": "Evasão",
        "type": "passiva",
        "description": "Quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou com status negativos."
      },
      {
        "name": "Panache",
        "type": "passiva",
        "description": "Sempre que faz um acerto crítico em combate ou reduz um inimigo a 0 HP, você recupera 1 PE."
      },
      {
        "name": "Presença Paralisante",
        "type": "passiva",
        "description": "Você soma seu Carisma em Iniciativa e, se for o primeiro na iniciativa, ganha uma ação padrão extra na primeira rodada. \nPré-requisito: Carisma 5."
      },
      {
        "name": "Folião",
        "type": "passiva",
        "description": "Você sabe fazer amizades durante festas, de noitadas em tavernas a bailes na corte. Nesses locais, você recebe +2 em testes de perícias de Carisma e a atitude de todas as pessoas em relação a você melhora em uma categoria. Pré-requisito: Carisma 1."
      },
      {
        "name": "Entrada Triunfal",
        "type": "passiva",
        "description": "Se um combate começar e você for o primeiro na iniciativa, recebe uma quantidade de HP temporários igual à metade da metade de seus HP máximos ate o final do combate"
      },
      {
        "name": "Onda de Sangue",
        "type": "passiva",
        "description": "Sempre que você deixa alguém sangrando, a perda de vida causada por sangramento aumenta em um passo (cumulativo até um máximo de 1d12)\nPré-requisito: Agilidade 5."
      },
      {
        "name": "Audácia",
        "type": "ativa",
        "description": "Quando faz um teste de perícia, você pode gastar 3 PM para somar seu Carisma no teste. Você não pode usar esta habilidade em testes de ataque."
      },
      {
        "name": "Flagelo dos Mares",
        "type": "ativa",
        "description": "Você aprende e pode lançar Amedrontar (atributo-chave Carisma). Esta não é uma habilidade mágica e provém de sua capacidade de incutir medo em seus inimigos uma vez por dia . Pré-requisito: Treinado em Intimidação."
      },
      {
        "name": "Poder de Bucaneiro",
        "type": "ativa",
        "description": "Você escolhe um dos poderes a seguir.\n Abusar dos Fracos. Quando ataca uma criatura sob efeito de uma condição de medo, seu dano aumenta em um passo. \nPré-requisito: Flagelo dos Mares.\n Amigos no Porto. Quando chega em uma comunidade portuária, você pode fazer um teste de Carisma (CD 10). Se passar, encontra um amigo para o qual pode pedir um favor ou que pode ajudá-lo como parceiro veterano de um tipo à sua escolha por um dia. \nPré-requisito: Carisma 3."
      },
      {
        "name": "Ataque Acrobático",
        "type": "ativa",
        "description": "Quando se aproxima de um inimigo com um salto ou pirueta (em termos de jogo, usando Atletismo ou Acrobacia para se mover sendo a DT16 ) e o ataca no mesmo turno, você recebe +2 nesse teste de ataque e na rolagem de dano."
      },
      {
        "name": "Pistoleiro",
        "type": "passiva",
        "description": "Você recebe proficiência com armas de fogo e +2 nas rolagens de dano com essas armas."
      },
      {
        "name": "Esgrimista",
        "type": "passiva",
        "description": "Quando usa uma arma corpo a corpo leve ou ágil, você soma sua Inteligência nas rolagens de dano.\nPré-requisito: Inteligência 2."
      },
      {
        "name": "Bravata Audaz",
        "type": "ativa",
        "description": "gastando 1 PM você jura fazer uma façanha específica, como roubar o tesouro de um dragão ou ganhar um beijo do príncipe ou da princesa até o fim do baile. Se cumprir a bravata, seus PM máximos aumentam em +1 permanentemente (aprovado pelo mestre)."
      },
      {
        "name": "Ripostar",
        "type": "ativa",
        "description": "Quando usa a habilidade Aparar e evita o ataque, você pode gastar 4 PE. Se fizer isso, pode fazer um ataque corpo a corpo imediato contra o inimigo que o atacou (se ele estiver em alcance). Pré-requisito: Agilidade 5."
      },
      {
        "name": "Grudar o Cano",
        "type": "ativa",
        "description": "Quando faz um ataque à distância com uma arma de fogo contra um oponente adjacente e gasta 1 PE, você não sofre a penalidade de –5 no teste de ataque e aumenta seu dano em um passo. Pré-requisitos: Treinado em Luta e Pistoleiro."
      },
      {
        "name": "Sortudo pra Caralho",
        "type": "ativa",
        "description": "Você encara os piores desafios e ri na cara deles, pois sabe que tem a sorte ao seu lado. Quando faz um teste, pode gastar 5 PE para rolá-lo novamente. Qualquer resultado 11 ou mais na segunda rolagem será considerado um 20 não natural. "
      }
    ]
  },
  "Invocador": {
    "passiveSlots": 3,
    "activeSlots": 1,
    "abilities": [
      {
        "name": "Vínculo Espiritual",
        "type": "passiva",
        "description": "Você possui uma ligação sobrenatural com suas criaturas conjuradas. Enquanto sua invocação estiver a até 9 metros de você, recebe +2 em testes de resistência contra efeitos sobrenaturais."
      },
      {
        "name": "Invocação Resistente",
        "type": "passiva",
        "description": "Suas criaturas conjuradas recebem +5 HP máximos."
      },
      {
        "name": "Familiaridade Arcana",
        "type": "passiva",
        "description": "Você recebe +5 em testes de Misticismo relacionados a criaturas sobrenaturais, entidades e invocações."
      },
      {
        "name": "Comandante de Criaturas",
        "type": "passiva",
        "description": "Quando sua criatura conjurada realiza um ataque, você pode adicionar seu valor de Carisma à rolagem de dano."
      },
      {
        "name": "Proteção Compartilhada",
        "type": "passiva",
        "description": "Enquanto sua criatura estiver a até 6 metros de você, uma vez por rodada, pode transferir para ela metade do dano de um ataque que receberia. O dano transferido não pode ser reduzido por essa habilidade novamente."
      },
      {
        "name": "Invocação Persistente",
        "type": "passiva",
        "description": "Quando sua criatura conjurada receber um ataque que a reduziria a 0 HP, você pode gastar 2 PM para mantê-la com 1 HP. Uma vez por cena."
      },
      {
        "name": "Especialização em Invocações",
        "type": "passiva",
        "description": "Escolha um tipo de criatura para especializar suas conjurações: bestas, espíritos ou monstros. Suas criaturas desse tipo recebem +2 no dano de seus ataques."
      },
      {
        "name": "Ataque Coordenado",
        "type": "ativa",
        "description": "Custo: 2 PM.\nQuando você realizar um ataque contra uma criatura, pode ordenar que sua invocação ataque imediatamente o mesmo alvo, sem precisar gastar uma ação adicional para comandá-la."
      },
      {
        "name": "Sacrifício da Invocação",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Reação.\nQuando você receber um ataque, pode ordenar que sua criatura conjurada se coloque na frente do golpe, recebendo todo o dano no seu lugar."
      },
      {
        "name": "Sobrecarga de Energia",
        "type": "ativa",
        "description": "Custo: 3 PM.\nExecução: Ação livre.\nVocê transfere energia adicional para sua criatura conjurada. Durante 2 rodadas, ela recebe:\n+2 na Defesa.\n+1 dado de dano nos ataques.\n+3 metros de deslocamento."
      },
      {
        "name": "Invocação Explosiva",
        "type": "ativa",
        "description": "Custo: 3 PM.\nExecução: Ação padrão.\nVocê desfaz sua criatura conjurada violentamente, liberando toda a energia que a mantém materializada. Todas as criaturas em alcance curto dela sofrem 3d6 de dano de energia.\nA invocação desaparece após a explosão."
      },
      {
        "name": "Chamado Emergencial",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação de movimento.\nVocê pode teleportar sua criatura conjurada para um espaço desocupado a até 9 metros de você."
      },
      {
        "name": "Recuperação de Vínculo",
        "type": "ativa",
        "description": "Custo: 5 PM.\nExecução: Ação padrão. \nSua criatura conjurada recupera 2d8+Carisma HP. Só pode ser utilizada uma vez por cena. "
      }
    ]
  },
  "Paladino": {
    "passiveSlots": 4,
    "activeSlots": 2,
    "abilities": [
      {
        "name": "Golpe Divino",
        "type": "ativa",
        "description": "Custo: 2 PM.\nQuando realiza um ataque corpo a corpo, você pode canalizar energia divina em sua arma, fortalecendo o golpe.\nAo utilizar esta habilidade:\n-  Soma seu Carisma ao teste de ataque.\n Adiciona +1d8 de dano de luz ao ataque."
      },
      {
        "name": "Cura pelas Mãos",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação de movimento.\nVocê canaliza energia divina através das mãos para restaurar os ferimentos de uma criatura em alcance corpo a corpo, incluindo você mesmo.\nO alvo recupera 1d4+1 PV.\nEsta habilidade causa dano de luz a mortos-vivos, em vez de restaurar seus PV."
      },
      {
        "name": "Abençoado",
        "type": "passiva",
        "description": "Você recebe a bênção de uma divindade, tornando-se um de seus representantes no mundo mortal.\nEscolha uma divindade para ser devoto."
      },
      {
        "name": "Código do Herói",
        "type": "passiva",
        "description": "Você deve sempre manter sua palavra e nunca pode recusar um pedido de ajuda de alguém inocente. Além disso, não pode mentir, trapacear ou roubar.\nCaso viole seu código, perde todos os seus PM e não consegue recuperá-los até o próximo dia. Além disso, não pode utilizar novamente suas habilidades de Julgamento Divino até realizar um novo descanso longo."
      },
      {
        "name": "Zelo",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação livre.\nVocê marca um inimigo em alcance longo. Enquanto estiver se movimentando na direção desse inimigo, seu deslocamento é dobrado.\nO efeito dura até o final da cena ou até o alvo ser derrotado."
      },
      {
        "name": "Caridade",
        "type": "passiva",
        "description": "O custo das suas habilidades de Paladino que tenham um aliado como alvo é reduzido em 1 PM, até o mínimo de 1 PM."
      },
      {
        "name": "Castidade",
        "type": "passiva",
        "description": "Você se torna imune a efeitos de encantamento e recebe +5 em testes de Intuição para identificar mentiras e blefes."
      },
      {
        "name": "Compaixão",
        "type": "passiva",
        "description": "Você pode utilizar Cura pelas Mãos em alcance curto.\nAlém disso, pode gastar PM adicionais para aumentar a cura em +1d2 para cada PM adicional gasto."
      },
      {
        "name": "Humildade",
        "type": "ativa",
        "description": "Execução: Ação completa.\nNa primeira rodada de um combate, você pode rezar e pedir orientação à sua divindade.\nVocê recebe uma quantidade de PM temporários igual ao seu Carisma. Esses pontos duram até o final da cena e não podem ultrapassar seu limite normal de gastos por turno."
      },
      {
        "name": "Ofuscamento",
        "type": "ativa",
        "description": "Quando utiliza Golpe Divino, você pode gastar 2 PM adicionais para liberar uma explosão de luz.\nTodos os inimigos em alcance curto ficam ofuscados até o início do seu próximo turno."
      },
      {
        "name": "Arrependimento",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação livre.\nVocê marca um inimigo em alcance curto.\nNa próxima vez que esse inimigo acertar um ataque contra você ou um aliado, deverá realizar um teste de Vontade (CD Carisma).\nCaso falhe, ficará atordoado durante seu próximo turno.\nSó pode ser utilizado uma vez por cena contra cada alvo."
      },
      {
        "name": "Autoridade",
        "type": "ativa",
        "description": "Custo: 3 PM.\nExecução: Ação padrão.\nVocê ordena que uma criatura em alcance curto obedeça a um comando simples, como \"pare\", \"abaixe a arma\" ou \"largue o objeto\".\nRealize um teste de Diplomacia oposto pelo teste de Vontade do alvo. Caso vença, ele obedece ao comando.\nNão funciona contra criaturas incapazes de compreender suas ordens ou que não possam ser influenciadas mentalmente.\nSó pode ser utilizado uma vez por cena.\nEfeito: Mental."
      },
      {
        "name": "Coragem",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação padrão.\nVocê inspira coragem em uma criatura em alcance curto, incluindo você mesmo.\nO alvo recebe:\n-  Imunidade a efeitos de medo.\n +2 em testes de ataque contra o inimigo com maior Defesa Física (DF) na cena.\nO efeito dura até o final da cena."
      },
      {
        "name": "Iluminação",
        "type": "ativa",
        "description": "Execução: Ação livre.\nVocê marca um inimigo em alcance curto com uma luz divina.\nSempre que acertar um ataque corpo a corpo contra esse inimigo, recupera 2 PE temporários.\nSó pode ser utilizado uma vez por cena e os pontos temporários desaparecem ao final dela."
      },
      {
        "name": "Justiça",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação livre.\nVocê marca um inimigo em alcance curto.\nNa próxima vez que ele causar dano a você ou a um aliado, deverá realizar um teste de Vontade (CD Carisma).\nCaso falhe, sofre dano de luz igual à metade do dano causado pelo ataque.\nO julgamento termina após ser ativado ou ao final da cena."
      },
      {
        "name": "Libertação",
        "type": "ativa",
        "description": "Custo: 3 PM.\nExecução: Ação padrão.\nVocê utiliza sua energia divina para remover uma condição negativa que esteja afetando uma criatura em alcance curto.\nPode remover condições como abalado, apavorado, paralisado, envenenado ou outras condições semelhantes, conforme decisão do mestre.\nNão remove doenças, maldições permanentes ou efeitos que exijam uma magia específica."
      },
      {
        "name": "Arma Sagrada",
        "type": "passiva",
        "description": "Quando utiliza Golpe Divino com a arma preferida de sua divindade, o dado adicional de dano de luz aumenta de 1d8 para 1d12."
      },
      {
        "name": "Aura Antimagia",
        "type": "ativa",
        "description": "Custo: 4 PM.\nExecução: Ação padrão\nVocê manifesta uma aura sagrada de proteção em um raio de 6 metros.\nEnquanto a aura estiver ativa, você e seus aliados dentro dela podem rolar novamente um teste de resistência contra uma magia recém-lançada, utilizando obrigatoriamente o segundo resultado.\nA aura dura 3 rodadas.\nPré-requisito: Carisma 6."
      },
      {
        "name": "Salvação",
        "type": "ativa",
        "description": "Custo: 2 PM.\nExecução: Ação livre.\nVocê marca um inimigo em alcance curto.\nAté o final da cena, sempre que acertar um ataque corpo a corpo contra esse inimigo, recupera 5 PV.\nO efeito termina caso o alvo seja derrotado ou a cena acabe. "
      }
    ]
  },
  "Duelista": {
    "passiveSlots": 3,
    "activeSlots": 2,
    "abilities": [
      {
        "name": "Mão Coçando",
        "type": "passiva",
        "description": "Você possui reflexos treinados para sacar suas armas rapidamente. Uma vez por rodada, pode sacar ou guardar uma arma de fogo como ação livre."
      },
      {
        "name": "Oia que eu te Pego",
        "type": "passiva",
        "description": "Quando realizar um ataque com uma arma de fogo contra um alvo que esteja a alcance curto ou médio, recebe +2 no teste de ataque, desde que não esteja desprevenido ou sob alguma condição que prejudique sua visão."
      },
      {
        "name": "Meu Xodó",
        "type": "passiva",
        "description": "Quando utilizar revólveres, recebe +1 dado de dano em ataques realizados contra alvos a alcance curto. Esse benefício não se aplica a espingardas, rifles ou outras armas de fogo."
      },
      {
        "name": "Calma, Se ta Brabo?",
        "type": "passiva",
        "description": "Você recebe +5 em testes de resistência contra efeitos de intimidação e medo. Além disso, não recebe penalidades por estar diante de um inimigo que esteja tentando intimidá-lo."
      },
      {
        "name": "Vista de Gambá",
        "type": "passiva",
        "description": "Você recebe +5 em testes de Percepção para identificar criaturas escondidas e observar movimentos . Além disso, ignora 1 penalidades de distância ao realizar ataques com armas de fogo."
      },
      {
        "name": "Só nós dois Bonitão",
        "type": "passiva",
        "description": "Quando estiver enfrentando apenas um inimigo em combate direto, sem outros adversários interferindo na disputa, recebe +2 em testes de Reflexos e Pontaria contra esse inimigo."
      },
      {
        "name": "Guarda aberta meu Chapa",
        "type": "passiva",
        "description": "Quando atingir um inimigo com um ataque de arma de fogo, você pode observar seu comportamento e identificar uma abertura. Seu próximo ataque contra esse mesmo alvo recebe +2 no dano. O benefício termina após o próximo ataque ou quando você escolher outro alvo. Só pode marcar uma criatura por vez."
      },
      {
        "name": "Chuva de Chumbo",
        "type": "ativa",
        "description": "Custo: 4 PE.\nExecução: Ação padrão.\nVocê realiza dois disparos rápidos contra um mesmo alvo ou dois alvos diferentes, desde que ambos estejam dentro do alcance da arma.\nCada disparo utiliza um teste de Pontaria separado e consome munição mias não tem desvantagem no segundo tiro, mais recebe -2 no total nos dois testes"
      },
      {
        "name": "OIA A CABEÇA",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação padrão.\nVocê dispara próximo de um inimigo para forçá-lo a se proteger.\nO alvo deve realizar um teste de Reflexos DT 15. Caso falhe, fica desprevenido até o início do próximo turno dele."
      },
      {
        "name": "Pé-Leve",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação de movimento.\nVocê executa um movimento rápido enquanto mantém sua arma apontada para o inimigo.\nAté o final do turno, recebe9linha: +3 em acerto\n +5 em testes de Reflexos contra ataques de oportunidade.\n Não recebe penalidades para inimigos corpo a corpo a você ou aliados."
      },
      {
        "name": "No capricho",
        "type": "ativa",
        "description": "Custo: 3 PE.\nExecução: Ação padrão.\nVocê concentra toda sua atenção em um único disparo, procurando atingir uma região vulnerável do inimigo.\nRealize um ataque com arma de fogo. Caso acerte, causa +2 dados de dano.\nCaso erre, perde a oportunidade de realizar outro ataque até o início do próximo turno.\nPré-requisito: Agilidade 3."
      },
      {
        "name": "Vamo conhecer o Diabo AGORA",
        "type": "ativa",
        "description": "Custo: 1 PE.\nExecução: Ação livre.\nQuando estiver com 25% ou menos de HP, você pode realizar um disparo desesperado contra um inimigo dentro do alcance de sua arma.\nEsse ataque recebe +5 no teste de Pontaria e causa +1 dado de dano.\nPode ser utilizado apenas uma vez por dia.\nPré-requisito: Vigor 2."
      },
      {
        "name": "Mãos do  Diabo",
        "type": "ativa",
        "description": "Custo: 2 PE.\nExecução: Ação padrão.\nVocê saca sua arma e realiza um disparo extremamente rápido contra um inimigo. Esse ataque recebe +5 no teste de Pontaria."
      }
    ]
  }
};
