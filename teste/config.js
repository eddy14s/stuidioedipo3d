const CONFIG = {
  pasta: "imagens_360/",
  extensao: "jpg",
  extensoes: {},
  totalImagens: 4,
  senha: "Nascer269",
  capa: "imagens_360/1.jpg",
  // Preenchido automaticamente pelo publicar.py -- guarda o nome do arquivo
  // original de cada imagem, pra reconhecer cada uma ao atualizar so as
  // imagens depois (mesmo que a ordem na pasta de origem mude), sem perder
  // titulos/posicoes/hotspots ja editados. Nao precisa mexer aqui na mao.
  arquivosOriginais: {
    1: "3.jpg",
    2: "4.jpg",
    3: "5.jpg",
    4: "6.jpg"
  },
  titulos: {
    1: "Banho Piscina",
    2: "Lavabo",
    3: "Banho Suíte01",
    4: "Banho Hospedes",
    5: "Banho 03"
  },
  // Ordem visual da galeria. Os números são IDs fixos das cenas/imagens;
  // reorganizar esta lista não altera arquivos, posições nem hotspots.
  ordemGaleria: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
posicoes: {
    1: { yaw: -64, pitch: 0 },
    2: { yaw: -84, pitch: -8 },
    3: { yaw: -123, pitch: -20 },
    4: { yaw: 89, pitch: -3 },
    5: { yaw: -11, pitch: -2 },
    6: { yaw: -20, pitch: -13 },
    7: { yaw: -31, pitch: -13 },
    8: { yaw: 151, pitch: -10 },
    9: { yaw: -123, pitch: -14 }
  },
hotspots: {}
};





