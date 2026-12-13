const CONFIG = {
  pasta: "imagens_360/",
  extensao: "png",
  extensoes: {},
  totalImagens: 11,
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
    4: "2.png",
    5: "3.png",
    6: "4.png",
    7: "5.png",
    8: "6.png",
    9: "7.png",
    10: "8.png",
    11: "9.png"
  },
  titulos: {
    1: "Banho Piscina",
    4: "Lavabo",
    5: "Banho Suíte01",
    6: "Banho Hospedes",
    7: "Banho 03"
  },
  // Ordem visual da galeria. Os números são IDs fixos das cenas/imagens;
  // reorganizar esta lista não altera arquivos, posições nem hotspots.
  ordemGaleria: [1, 4, 5, 6, 7, 8, 9, 10, 11, 2, 3],
posicoes: {
    1: { yaw: -64, pitch: 0 },
    4: { yaw: -84, pitch: -8 },
    5: { yaw: -123, pitch: -20 },
    6: { yaw: 89, pitch: -3 },
    7: { yaw: -11, pitch: -2 },
    8: { yaw: -20, pitch: -13 }
  },
hotspots: {}
};





