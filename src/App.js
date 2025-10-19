import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        {/* Header với hoa và tiêu đề */}
        <header className="header">
          <div className="flowers">
            <div className="flower flower-1">🌸</div>
            <div className="flower flower-2">🌺</div>
            <div className="flower flower-3">🌻</div>
            <div className="flower flower-4">🌷</div>
            <div className="flower flower-5">🌹</div>
          </div>
          <h1 className="main-title">Chúc Mừng</h1>
          <h2 className="sub-title">Ngày Phụ Nữ Việt Nam</h2>
          <div className="date">20/10</div>
        </header>

        {/* Nội dung chúc mừng */}
        <main className="main-content">
          <div className="message-card">
            <div className="flower-icon">🌸</div>
            <p className="message">
              Gửi đến những người phụ nữ tuyệt vời nhất!
            </p>
            <p className="wish">
              Chúc các bạn luôn xinh đẹp, hạnh phúc và thành công trong cuộc sống! 
              Cảm ơn các bạn đã mang đến cho thế giới này những điều tuyệt vời nhất.
            </p>
          </div>

          {/* Animation hearts */}
          <div className="floating-hearts">
            <div className="heart-animation">💕</div>
            <div className="heart-animation">💖</div>
            <div className="heart-animation">💗</div>
            <div className="heart-animation">💝</div>
            <div className="heart-animation">💘</div>
          </div>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>Made with ❤️ for Vietnamese Women</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
