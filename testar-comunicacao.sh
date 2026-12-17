#!/usr/bin/env bash

BASE="http://localhost:8080"
TEMP=$(mktemp)
FALHAS=0
TESTES=0

verificar() {
    local caminho="$1"
    local status_esperado="$2"
    local resposta_esperada="$3"

    TESTES=$((TESTES + 1))

    local status
    if ! status=$(curl -sS --max-time 5 \
        -o "$TEMP" -w "%{http_code}" "$BASE$caminho"); then
        echo "[FALHA] $caminho - servidor inacessível"
        FALHAS=$((FALHAS + 1))
        return
    fi

    local resposta
    resposta=$(cat "$TEMP")

    if [[ "$status" == "$status_esperado" ]] &&
       [[ "$resposta" == "$resposta_esperada" ]]; then
        echo "[OK] $caminho - HTTP $status"
    else
        echo "[FALHA] $caminho"
        echo "  HTTP esperado: $status_esperado | Recebido: $status"
        echo "  Resposta: $resposta"
        FALHAS=$((FALHAS + 1))
    fi
}

verificar_arquivo() {
    local caminho="$1"
    local conteudo="$2"

    TESTES=$((TESTES + 1))

    local status
    if ! status=$(curl -sS --max-time 5 \
        -o "$TEMP" -w "%{http_code}" "$BASE$caminho"); then
        status="000"
    fi

    if [[ "$status" == "200" ]] &&
       grep -qF "$conteudo" "$TEMP"; then
        echo "[OK] $caminho - HTTP 200"
    else
        echo "[FALHA] $caminho - HTTP $status"
        FALHAS=$((FALHAS + 1))
    fi
}

echo ""
echo "========================================"
echo " TESTE DE COMUNICACAO - E-COMMERCE"
echo "========================================"
echo ""

echo "--- FRONTEND ---"

verificar_arquivo "/painel" "Commerce"
verificar_arquivo "/public/style.css" ":root"
verificar_arquivo "/public/script.js" "consultarAPI"

echo ""
echo "--- USUARIOS ---"

verificar "/" "200" "Servidor de e-commerce online!"
verificar "/usuarios" "200" "Lista de todos os usuários cadatrados"
verificar "/usuarios/perfil" "200" "Página de perfil do usuário logado"
verificar "/usuarios/login" "200" "Formulário de login de usuários"
verificar "/usuarios/123" "200" "Detalhes do usuário com ID: 123"

echo ""
echo "--- PRODUTOS ---"

verificar "/produtos" "200" "Catálogo de produtos disponíveis"
verificar "/produtos/promocoes" "200" "Lista de produtos em promoção"
verificar "/produtos/categoria/informatica" "200" "Filtrando produtos pela categoria: informatica"

echo ""
echo "--- PEDIDOS ---"

verificar "/pedidos" "200" "Lista geral de pedidos realizados"
verificar "/pedidos/meus-pedidos" "200" "Histórico de pedidos do cliente"
verificar "/pedidos/status/PED-99" "200" "Consultando status do pedido número: PED-99"

echo ""
echo "--- TRATAMENTO 404 ---"

verificar "/rota-inexistente" "404" "Recurso não encontrado no servidor!"

rm -f "$TEMP"

echo ""
echo "========================================"
echo " RESULTADO FINAL"
echo "========================================"
echo "Testes executados: $TESTES"
echo "Falhas: $FALHAS"

if [[ "$FALHAS" -eq 0 ]]; then
    echo "STATUS: TODOS OS TESTES PASSARAM!"
else
    echo "STATUS: EXISTEM TESTES COM FALHA."
fi

echo "========================================"

exit "$FALHAS"
