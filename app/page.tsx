async function getJogos() {
  const res = await fetch("https://www.scorebat.com/video-api/v3/");
  const data = await res.json();
  return data.response;
}

export default async function Home() {
  const jogos = await getJogos();

  return (
    <main>
      <h1>Jogos de Futebol</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "20px",
        }}
      >
        {jogos.map((jogo: any) => (
          <div
            key={jogo.title}
            style={{ border: "1px solid #ccc", padding: "10px" }}
          >
            <h3>{jogo.title}</h3>
            <p>{jogo.competition}</p>
            <img src={jogo.thumbnail} width={400} alt="" />
          </div>
        ))}
      </div>
    </main>
  );
}
