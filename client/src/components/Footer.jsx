export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>◈</span> DriveAway &copy; {new Date().getFullYear()}
        <span style={{ opacity: 0.3 }}>·</span>
        Car Rental Made Simple
      </div>
    </footer>
  );
}
