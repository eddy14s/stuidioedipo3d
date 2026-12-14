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
    4: "12.png",
    5: "2.png",
    6: "3.png",
    7: "4.png",
    8: "5.png",
    9: "7.png",
    10: "8.png",
    11: "9.png"
  },
  titulos: {
    1: "Banho Piscina",
    5: "Lavabo",
    6: "Banho Suíte01",
    7: "Banho Hospedes",
    8: "Banho 03"
  },
  // Ordem visual da galeria. Os números são IDs fixos das cenas/imagens;
  // reorganizar esta lista não altera arquivos, posições nem hotspots.
  ordemGaleria: [1, 5, 6, 7, 8, 9, 10, 11, 2, 3, 4],
posicoes: {
    1: { yaw: -64, pitch: 0 },
    5: { yaw: -84, pitch: -8 },
    6: { yaw: -123, pitch: -20 },
    7: { yaw: 89, pitch: -3 },
    8: { yaw: -11, pitch: -2 }
  },
hotspots: {}
};





