const cardsData = [
  { id: 1, title: 'Kakashi', img: 'https://imgs.search.brave.com/qkqSYajcc-YMhWMGb3TBcy5gXJUJ76fO9XVGpWpffdE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDc2NTkz/NzcuanBn' },
  { id: 2, title: 'Itachi', img: 'https://imgs.search.brave.com/9N6PjYjjBm4PIQXVpsVxcg-KWJaSGQuxN0UUs4Cg9Ik/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2I2L2Nm/LzgxL2I2Y2Y4MTc5/ZjU5MmZkNTFmYmNm/NDczMzZhYTE0Njcx/LmpwZw' },
  { id: 3, title: 'Jiraiya', img: 'https://imgs.search.brave.com/7aq-xYg1Ll-spEqIGnbX7dRT-rMxiXHPOMea9bIAMNQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2RlLzZj/LzZiL2RlNmM2YjE3/MGM1OTkwOTYyYjc4/NzE3ODkwN2MxOTYx/LmpwZw' }
]

export default function Cards() {
  return (
    <div className="row">
      {cardsData.map(card => (
        <div className="col-md-4" key={card.id}>
          <div className="card shadow-sm">
            <img
              src={card.img}
              className="card-img-top"
              alt="imagen"
              style={{ height: '400px', objectFit: 'cover' }}
            />

            <div className="card-body">
              <h5 className="card-title">{card.title}</h5>
              <p className="card-text">Contenido de ejemplo</p>

              <button
                className="btn btn-primary"
                onClick={() => alert(`Click en ${card.title}`)}
              >
                Ver más
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}