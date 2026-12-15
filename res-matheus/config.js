const CONFIG = {
  pasta: "imagens_360/",
  extensao: "png",
  extensoes: {},
  totalImagens: 16,
  senha: "Praia460",
  capa: "imagens_360/1.jpg",
  // Preenchido automaticamente pelo publicar.py -- guarda o nome do arquivo
  // original de cada imagem, pra reconhecer cada uma ao atualizar so as
  // imagens depois (mesmo que a ordem na pasta de origem mude), sem perder
  // titulos/posicoes/hotspots ja editados. Nao precisa mexer aqui na mao.
  arquivosOriginais: {
    1: "1.png",
    2: "10.png",
    3: "11.png",
    4: "12.png",
    5: "13.png",
    6: "14.png",
    7: "15.png",
    8: "16.png",
    9: "2.png",
    10: "3.png",
    11: "4.png",
    12: "5.png",
    13: "6.png",
    14: "7.png",
    15: "8.png",
    16: "9.png"
  },
  titulos: {
    1: "Banho Piscina",
    9: "Lavabo",
    10: "Banho Suíte01",
    11: "Banho Hospedes",
    12: "Banho 03"
  },
  // Ordem visual da galeria. Os números são IDs fixos das cenas/imagens;
  // reorganizar esta lista não altera arquivos, posições nem hotspots.
  ordemGaleria: [1, 9, 10, 11, 12, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, 13],
posicoes: {
    1: { yaw: -64, pitch: 0 },
    9: { yaw: -84, pitch: -8 },
    10: { yaw: -123, pitch: -20 },
    11: { yaw: 89, pitch: -3 },
    12: { yaw: -11, pitch: -2 }
  },
hotspots: {}
};





