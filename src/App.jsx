import { useState, useRef } from "react";
import html2canvas from 'html2canvas';
import "./App.css";

export default function App() {
  const [nome, setNome] = useState("Seu Nome");
  const [nomeCor, setNomeCor] = useState("#e4004b");

  const [cargo, setCargo] = useState("Cargo ou Título");
  const [cargoCor, setCargoCor] = useState("#ed775a");

  const [bio, setBio] = useState("Escreva uma breve biografia aqui...");
  const [bioCor, setBioCor] = useState("#333333");

  const [imagem, setImagem] = useState("https://via.placeholder.com/150");

  // Habilidades
  const [habilidade, setHabilidade] = useState("");
  const [habilidades, setHabilidades] = useState([]);

  // Estilos do Cartão
  const [faixaBg, setFaixaBg] = useState("#ggggg"); // cor ou URL
  const [cardBg, setCardBg] = useState("#ffffff");

  const cardRef = useRef(null);

  const adicionarHabilidade = () => {
    if (habilidade.trim() !== "") {
      setHabilidades([...habilidades, habilidade.trim()]);
      setHabilidade("");
    }
  };

  const removerHabilidade = (index) => {
    setHabilidades(habilidades.filter((_, i) => i !== index));
  };

  // Função para detectar se é URL de imagem
  const isImageUrl = (str) =>
    str.startsWith("http://") || str.startsWith("https://") || str.startsWith("www");

  const handleDownload = () => {
    if (cardRef.current) {
      html2canvas(cardRef.current, { useCORS: true }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'cartao-de-visita.png';
        link.click();
      }).catch(err => {
        console.error("Oops, something went wrong!", err);
      });
    }
  };

  return (
    <div className="app-container">
      {/* Formulário */}
      <div className="formulario">
        <h2>Personalizar de Cartão</h2>

        {/* Nome */}
        <label>Nome:</label>
        <div className="color-input-container">
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
          <label className="color-picker-icon">
            <input type="color" value={nomeCor} onChange={(e) => setNomeCor(e.target.value)} />
          </label>
        </div>
        {/* Cargo */}
        <label>Cargo/Título:</label>
        <div className="color-input-container">
          <input type="text" value={cargo} onChange={(e) => setCargo(e.target.value)} />
          <label className="color-picker-icon">
            <input type="color" value={cargoCor} onChange={(e) => setCargoCor(e.target.value)} />
          </label>
        </div>

        {/* Biografia */}
        <label>Biografia:</label>
        <div className="color-input-container">
          <textarea rows="3" value={bio} onChange={(e) => setBio(e.target.value)} />
          <label className="color-picker-icon">
            <input type="color" value={bioCor} onChange={(e) => setBioCor(e.target.value)} />
          </label>
        </div>

        {/* Imagem */}
        <label>URL da Imagem de Perfil:</label>
        <input type="text" value={imagem} onChange={(e) => setImagem(e.target.value)} />

        {/* Cor/Imagem Faixa Superior */}
        <label>Cor ou URL da Faixa Superior:</label>
        <div className="color-input-container">
          <input
            type="text"
            value={faixaBg}
            placeholder="#e4004b ou https://exemplo.com/fundo.jpg"
            onChange={(e) => setFaixaBg(e.target.value)}
          />
          <label className="color-picker-icon">
            <input type="color" onChange={(e) => setFaixaBg(e.target.value)} />
          </label>
        </div>

        {/* Cor Fundo do Cartão */}
        <label>Cor de Fundo do Cartão:</label>
        <div className="color-input-container">
          <input
            type="text"
            value={cardBg}
            placeholder="#ffffff"
            onChange={(e) => setCardBg(e.target.value)}
          />
          <label className="color-picker-icon">
            <input type="color" value={cardBg} onChange={(e) => setCardBg(e.target.value)} />
          </label>
        </div>

        {/* Habilidades */}
        <label>Habilidades:</label>
        <div className="habilidade-input">
          <input
            type="text"
            value={habilidade}
            onChange={(e) => setHabilidade(e.target.value)}
            placeholder="Digite uma habilidade"
          />
          <button onClick={adicionarHabilidade}>Adicionar</button>
        </div>
        <div className="habilidades-lista">
          {habilidades.map((hab, index) => (
            <span
              key={index}
              className="habilidade-badge"
              onClick={() => removerHabilidade(index)}
            >
              {hab} ✕
            </span>
          ))}
        </div>
         <div className="download-container">
            <button onClick={handleDownload} className="download-btn">Baixar Cartão</button>
        </div>
      </div>

      {/* Cartão de Perfil */}
      <div
        ref={cardRef}
        className="cartao"
        style={{
          background: cardBg,
        }}
      >
        <div
          className="cartao-faixa"
          style={{
            background: isImageUrl(faixaBg)
              ? `url(${faixaBg}) center/cover`
              : faixaBg,
          }}
        ></div>
        <div className="cartao-avatar">
          <img src={imagem} alt="Perfil" className="cartao-imagem" crossOrigin="anonymous" />
        </div>
        <h2 style={{ color: nomeCor }}>{nome}</h2>
        <h3 style={{ color: cargoCor }}>{cargo}</h3>
        <p style={{ color: bioCor }}>{bio}</p>

        <div className="habilidades-cartao">
          {habilidades.map((hab, index) => (
            <span key={index} className="habilidade-badge">
              {hab}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
