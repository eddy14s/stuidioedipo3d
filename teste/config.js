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
  ordemGaleria: [1, 2, 3, 4],
posicoes: {
    1: { yaw: 25, pitch: -1 },
    2: { yaw: 138, pitch: -8 },
    3: { yaw: 144, pitch: -33 },
    4: { yaw: 67, pitch: -16 }
  },
hotspots: {
    1: [
      { destino: 2, yaw: 18, pitch: 0 }
    ],
    2: [
      { destino: 1, yaw: -72, pitch: -20 },
      { destino: 4, yaw: 132, pitch: -12 },
      { destino: 3, yaw: -158, pitch: -11 }
    ],
    3: [
      { destino: 2, yaw: 39, pitch: -12 }
    ],
    4: [
      { destino: 2, yaw: -38, pitch: -7 }
    ]
  }
};





