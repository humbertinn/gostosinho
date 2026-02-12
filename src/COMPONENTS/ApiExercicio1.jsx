function ApiExercicio1() {
  function buscarGatinho() {
    var status = document.getElementById("status");
    var imagem = document.getElementById("foto-gato");

    status.innerText = "Buscando gatinho na nuvem...";

    fetch("https://api.thecatapi.com/v1/images/search");
    then(function (resposta) {
      return resposta.json();
    })
      .then(function (dados) {
        var urlGato = dados[0].url;

        imagem.src = urlGato;
        imagem.style.display = "block";
        status.innerText = "Gatinho carregado com sucesso!";
      })

      .catch(function (erro) {
        status.innerText = "Ops! O Mensageiro se perdeu.";
        console.error("Erro no fetch:", erro);
      });
  }

  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid #ff9800",
        marginTop: "10px",
        textAlign: "center",
      }}
    >
      <h2>Api Externa: The Cat Api</h2>
      <button
        onClick={buscarGatinho}
        style={{ padding: "10px", cursor: "pointer" }}
      >
        Trazer novo Gatinho
      </button>

      <p id="status">Aguardando comando...</p>
      <img
        id="foto-gato"
        src=""
        alt="Gato"
        style={{
          width: "250px",
          display: "none",
          margin: "10px auto",
          borderRadius: "10px",
        }}
      />
    </div>
  );
}

export default ApiExercicio1;
