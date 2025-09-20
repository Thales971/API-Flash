import dados from "../models/dados.js";
const { flashs } = dados;

const getAllflashs = (req, res) => {
  res.status(200).json({
    total: flashs.length,
    flashs: flashs,
  });
};

const getFlashsById = (req, res) => {
  let id = parseInt(req.params.id);

  const flash = flashs.find((c) => c.id === id);

  if (flash) {
    res.status(200).json({
      success: true,
      flash: flash,
    });
  }

  res.status(400).json({
    success: false,
    message: "flash nao encontrado",
  });
};

const createFlash = (req, res) => {
  const { nome, nivelPoder, categoria, tipo } = req.body;

  const categoriasLista = ["Comum", "Incomum", "Raro", "Épico", "Lendário"];

  const tiposLista = [
    "Velocista",
    "Velocista Negativo",
    "Telepata",
    "Tecnologia",
    "Meta-humano",
  ];

  if (!nome) {
    return res.status(400).json({
      success: false,
      message: "O campo 'nome' é obrigatório para criar uma flash!",
    });
  }

  if (!nivelPoder || nivelPoder <= 0 || nivelPoder > 10) {
    return res.status(400).json({
      success: false,
      message: "O campo 'nivelPoder' é obrigatório e deve estar entre 1 e 10!",
    });
  }

  if (!categoria || !categoriasLista.includes(categoria)) {
    return res.status(400).json({
      success: false,
      message: `O campo 'categoria' é obrigatório e deve ser uma das opções: ${categoriasLista.join(
        ", "
      )}!`,
    });
  }

  if (!tipo || !tiposLista.includes(tipo)) {
    return res.status(400).json({
      success: false,
      message: `O campo 'tipo' é obrigatório e deve ser uma das opções: ${tiposLista.join(
        ", "
      )}!`,
    });
  }

  const novoFlash = {
    id: flashs.length + 1,
    nome,
    nivelPoder,
    categoria,
    tipo: tipo.toLowerCase(),
  };

  flashs.push(novoFlash);

  res.status(201).json({
    success: true,
    message: "flash criado com sucesso!",
    flash: novoFlash,
  });
};

const deleteFlash = (req, res) => {
  let id = parseInt(req.params.id);
  const flashParaRemover = flashs.find((c) => c.id === id);

  if (!flashParaRemover) {
    return res.status(404).json({
      success: false,
      message: "Este flash nao existe",
    });
  }

  const flashsFiltrados = flashs.filter((flash) => flash.id !== id);
  flashs.splice(0, flashs.length, ...flashsFiltrados);
  res.status(200).json({
    success: true,
    message: "flash deletado com sucesso",
    flashRemovido: flashParaRemover,
  });
};

const updateFlash = (req, res) => {
  const id = parseInt(req.params.id);

  const { nome, nivelPoder, categoria, tipo } = req.body;

  const categoriasLista = ["Comum", "Incomum", "Raro", "Épico", "Lendário"];

  const tipoLista = [
    "Velocista",
    "Velocista Negativo",
    "Telepata",
    "Tecnologia",
    "Meta-humano",
  ];

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "O id deve ser um número válido",
    });
  }

  const flashExiste = flashs.find((flash) => flash.id === id);

  if (!flashExiste) {
    return res.status(400).json({
      success: false,
      message: " Flash não existe.",
    });
  }

  if (nivelPoder) {
    if (nivelPoder <= 0 || nivelPoder >= 10) {
      return res.status(400).json({
        success: false,
        message: "O campo 'nivelPoder' deve estar entre 1 e 10!",
      });
    }
  }

  if (categoria) {
    if (!categoriasLista.includes(categoria)) {
      return res.status(400).json({
        success: false,
        message: `O campo 'categoria' deve ser uma das opções: ${categoriasLista.join(
          ", "
        )}!`,
      });
    }
  }

  if (tipo) {
    if (!tipoLista.includes(tipo)) {
      return res.status(400).json({
        success: false,
        message: `O campo 'tipo' deve ser uma das opções: ${tipoLista.join(
          ", "
        )}!`,
      });
    }
  }

  const flashAtualizados = flashs.map((flash) => {
    return flash.id === id
      ? {
          ...flash,
          ...(nome && { nome }),
          ...(nivelPoder && { nivelPoder }),
          ...(categoria && { categoria }),
          ...(tipo && { tipo }),
        }
      : flash;
  });

  flashs.splice(0, flashs.length, ...flashAtualizados);

  const flashNovo = flashs.find((flash) => flash.id === id);

  res.status(200).json({
    success: true,
    message: "Dados atualizados com sucesso",
    flash: flashNovo,
  });
};

export { getAllflashs, getFlashsById, createFlash, deleteFlash, updateFlash };
