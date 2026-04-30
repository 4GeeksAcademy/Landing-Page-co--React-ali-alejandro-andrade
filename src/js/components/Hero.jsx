export default function Hero() {
  return (
    <div
      className="p-5 mb-4 rounded-3 text-white"
      style={{
        backgroundImage: "url('https://wallpapercave.com/wp/wp11182935.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container-fluid py-5" style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '10px' }}>
        <h1 className="display-5 fw-bold">Bienvenido</h1>
        <p className="col-md-8 fs-4">
          Ejemplo profesional en React usando JSX + Bootstrap
        </p>
        <button className="btn btn-primary btn-lg">Acción</button>
      </div>
    </div>
  )
}
