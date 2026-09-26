export default function Breadcrumb() {
  return (
    <nav className="breadcrumb-section" aria-label="Breadcrumb">
      <div className="container">
        <ol className="breadcrumb">
          <li><a href="/">HOME</a></li>
          <li aria-hidden="true" className="breadcrumb-sep">|</li>
          <li aria-current="page">SHOP</li>
        </ol>
      </div>
    </nav>
  );
}
