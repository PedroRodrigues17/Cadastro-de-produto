const form = document.getElementById("form");

const nome = document.getElementById("nome");
const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo");
const cor = document.getElementById("cor");
const armazenamento = document.getElementById("armazenamento");
const ram = document.getElementById("ram");
const imei = document.getElementById("imei");
const preco = document.getElementById("preco");
const quantidade = document.getElementById("quantidade");
const dataEntrada = document.getElementById("dataEntrada");
const condicao = document.getElementById("condicao");
const descricao = document.getElementById("descricao");
const sucesso = document.getElementById("sucesso");

const campos = [
  nome,
  marca,
  modelo,
  cor,
  armazenamento,
  ram,
  imei,
  preco,
  quantidade,
  dataEntrada,
  condicao,
  descricao
];

function setErro(el, msg) {
  const small = el.parentElement.querySelector("small");
  small.textContent = msg;
  el.classList.add("erro");
  el.classList.remove("sucesso");
}

function setSucesso(el) {
  const small = el.parentElement.querySelector("small");
  small.textContent = "";
  el.classList.remove("erro");
  el.classList.add("sucesso");
}

function limparEstados() {
  campos.forEach((el) => {
    const small = el.parentElement.querySelector("small");
    small.textContent = "";
    el.classList.remove("erro", "sucesso");
  });
}

function limparMensagemSucesso() {
  sucesso.textContent = "";
}

function validarNome() {
  const v = nome.value.trim();
  if (v.length < 3) {
    setErro(nome, "Nome deve ter no mínimo 3 caracteres");
    return false;
  }
  setSucesso(nome);
  return true;
}

function validarSelect(el, msg) {
  if (el.value === "") {
    setErro(el, msg);
    return false;
  }
  setSucesso(el);
  return true;
}

function validarTextoObrigatorio(el, msg) {
  const v = el.value.trim();
  if (v === "") {
    setErro(el, msg);
    return false;
  }
  setSucesso(el);
  return true;
}

function validarImei() {
  const valor = imei.value.trim();

  if (!/^[0-9]{8,}$/.test(valor)) {
    setErro(imei, "IMEI deve ter no mínimo 8 números");
    return false;
  }

  setSucesso(imei);
  return true;
}

function validarPreco() {
  const v = preco.value;
  const n = Number(v);

  if (v === "" || !Number.isFinite(n) || n <= 0) {
    setErro(preco, "Preço deve ser um número positivo");
    return false;
  }

  setSucesso(preco);
  return true;
}

function validarQuantidade() {
  const v = quantidade.value.trim();

  if (!/^[1-9]\d*$/.test(v)) {
    setErro(quantidade, "Quantidade deve ser um número inteiro maior que 0");
    return false;
  }

  setSucesso(quantidade);
  return true;
}

function validarData() {
  if (dataEntrada.value === "") {
    setErro(dataEntrada, "Informe a data de entrada");
    return false;
  }

  setSucesso(dataEntrada);
  return true;
}

function validarDescricao() {
  const v = descricao.value.trim();

  if (v.length < 10) {
    setErro(descricao, "Descrição deve ter no mínimo 10 caracteres");
    return false;
  }

  setSucesso(descricao);
  return true;
}

function validarFormulario() {
  let ok = true;

  if (!validarNome()) ok = false;
  if (!validarSelect(marca, "Selecione uma marca")) ok = false;
  if (!validarTextoObrigatorio(modelo, "Campo obrigatório")) ok = false;
  if (!validarSelect(cor, "Selecione uma cor")) ok = false;
  if (!validarSelect(armazenamento, "Selecione o armazenamento")) ok = false;
  if (!validarSelect(ram, "Selecione a memória RAM")) ok = false;
  if (!validarImei()) ok = false;
  if (!validarPreco()) ok = false;
  if (!validarQuantidade()) ok = false;
  if (!validarData()) ok = false;
  if (!validarSelect(condicao, "Selecione a condição")) ok = false;
  if (!validarDescricao()) ok = false;

  return ok;
}

imei.addEventListener("input", () => {
  imei.value = imei.value.replace(/\D/g, "");
  limparMensagemSucesso();
  validarImei();
});

nome.addEventListener("input", () => {
  limparMensagemSucesso();
  validarNome();
});

modelo.addEventListener("input", () => {
  limparMensagemSucesso();
  validarTextoObrigatorio(modelo, "Campo obrigatório");
});

descricao.addEventListener("input", () => {
  limparMensagemSucesso();
  validarDescricao();
});

preco.addEventListener("input", () => {
  limparMensagemSucesso();
  validarPreco();
});

quantidade.addEventListener("input", () => {
  limparMensagemSucesso();
  validarQuantidade();
});

marca.addEventListener("change", () => {
  limparMensagemSucesso();
  validarSelect(marca, "Selecione uma marca");
});

cor.addEventListener("change", () => {
  limparMensagemSucesso();
  validarSelect(cor, "Selecione uma cor");
});

armazenamento.addEventListener("change", () => {
  limparMensagemSucesso();
  validarSelect(armazenamento, "Selecione o armazenamento");
});

ram.addEventListener("change", () => {
  limparMensagemSucesso();
  validarSelect(ram, "Selecione a memória RAM");
});

condicao.addEventListener("change", () => {
  limparMensagemSucesso();
  validarSelect(condicao, "Selecione a condição");
});

dataEntrada.addEventListener("change", () => {
  limparMensagemSucesso();
  validarData();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  sucesso.textContent = "";

  const ok = validarFormulario();
  if (!ok) return;

  sucesso.textContent = "Produto cadastrado com sucesso!";
  form.reset();
  limparEstados();
});