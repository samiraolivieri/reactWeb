import '../componentes/home.css'

function Home() {

  const noticias = [
    {
      id: 1,
      imagem: "https://bit.coit.es/wp-content/uploads/2021/10/ciberseguridad-scaled.jpg",
      titulo: "Nova IA revoluciona o mercado",
      descricao: "Uma nova tecnologia promete mudar a forma como usamos inteligência artificial."
    },
    {
      id: 2,
      imagem: "https://th.bing.com/th/id/R.cbd1f9838111f8556a112cf6a15fec4a?rik=KaeRSUNW9jjUmg&pid=ImgRaw&r=0",
      titulo: "React domina o mercado",
      descricao: "React continua sendo uma das bibliotecas mais usadas do mundo."
    },
    {
      id: 3,
      imagem: "https://img.olhardigital.com.br/uploads/acervo_imagens/2020/01/20200113080337.jpg",
      titulo: "Segurança digital em alta",
      descricao: "Ataques cibernéticos aumentam e exigem mais proteção."
    }
  ];

  return (


    <>
      <div className='container'>
      <div className='cards'>
        {noticias.map((noticia) => (
          <div className='card'>
          <h1>{noticia.id}</h1>
          <img src={noticia.imagem} />
          <h2>{noticia.titulo}</h2>
          <h4>{noticia.descricao}</h4>
        </div>
        
        ))}
    
      </div>
      </div>

    </>
  )
}

export default Home