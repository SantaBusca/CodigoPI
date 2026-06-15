from flask import Flask, jsonify, request
import mysql.connector

app = Flask(__name__)
app.config['JSON_AS_ASCII'] = False

def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="ifrn",
        password="ifrn1234",
        database="santaBusca"
    )

@app.route("/api/categorias")
def listar_categorias():
    conn = conectar()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        "SELECT c.id AS categoria_id, c.nome AS categoria_nome, "
        "e.id AS estabelecimento_id, e.nome AS estabelecimento_nome, e.lat, e.lon "
        "FROM categoria c "
        "LEFT JOIN estabelecimento e ON e.categoria_id = c.id "
        "ORDER BY c.id, e.id"
    )
    linhas = cursor.fetchall()
    cursor.close()
    conn.close()

    categorias = []
    categoria_map = {}
    for linha in linhas:
        cid = linha["categoria_id"]
        if cid not in categoria_map:
            categoria_map[cid] = {
                "nome": linha["categoria_nome"],
                "locais": []
            }
            categorias.append(categoria_map[cid])

        if linha["estabelecimento_id"] is not None:
            categoria_map[cid]["locais"].append({
                "nome": linha["estabelecimento_nome"],
                "lat": float(linha["lat"]),
                "lon": float(linha["lon"])
            })

    return jsonify(categorias)

@app.route("/api/produtos")
def listar_produtos():
    categoria_filtro = request.args.get("categoria")
    conn = conectar()
    cursor = conn.cursor(dictionary=True)

    query = (
        "SELECT p.id AS produto_id, p.nome AS produto_nome, p.emoji, "
        "c.nome AS categoria_nome, i.id AS item_id, i.marca, "
        "e.nome AS estabelecimento_nome, pr.preco "
        "FROM produto p "
        "JOIN categoria c ON c.id = p.categoria_id "
        "LEFT JOIN item i ON i.produto_id = p.id "
        "LEFT JOIN preco pr ON pr.item_id = i.id "
        "LEFT JOIN estabelecimento e ON e.id = pr.estabelecimento_id "
    ""
    )
    params = []

    if categoria_filtro:
        query += "WHERE c.nome = %s "
        params.append(categoria_filtro)

    query += "ORDER BY p.id, i.id, e.id"
    cursor.execute(query, tuple(params))
    linhas = cursor.fetchall()
    cursor.close()
    conn.close()

    produtos = []
    produto_map = {}
    item_map = {}

    for linha in linhas:
        pid = linha["produto_id"]
        iid = linha["item_id"]

        if pid not in produto_map:
            produto_map[pid] = {
                "nome": linha["produto_nome"],
                "emoji": linha["emoji"],
                "categoria": linha["categoria_nome"],
                "itens": []
            }
            produtos.append(produto_map[pid])
            item_map[pid] = {}

        if iid is not None and iid not in item_map[pid]:
            item_map[pid][iid] = {
                "marca": linha["marca"],
                "mercados": []
            }
            produto_map[pid]["itens"].append(item_map[pid][iid])

        if iid is not None and linha["estabelecimento_nome"] is not None:
            item_map[pid][iid]["mercados"].append({
                "nome": linha["estabelecimento_nome"],
                "preco": float(linha["preco"])
            })

    return jsonify(produtos)

@app.route("/api/estabelecimentos")
def listar_estabelecimentos():
    conn = conectar()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        "SELECT e.id, e.nome, e.lat, e.lon, c.nome AS categoria "
        "FROM estabelecimento e "
        "JOIN categoria c ON c.id = e.categoria_id "
        "ORDER BY c.id, e.id"
    )
    estabelecimentos = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(estabelecimentos)

@app.route("/api/dados")
def dados_completos():
    return jsonify({
        "produtos": listar_produtos().get_json(),
        "categorias": listar_categorias().get_json()
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080, debug=True)
